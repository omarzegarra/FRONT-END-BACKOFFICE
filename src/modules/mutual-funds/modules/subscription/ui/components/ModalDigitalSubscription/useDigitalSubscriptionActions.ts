import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { IMutualFundSubscription } from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { CANAL_VALUES, DIGITAL_RETURN_DEPOSIT_DEFAULTS, STATUS_ACTIONS } from "modules/mutual-funds/const";
import { useFilterParamsSubscriptionFund } from "../../../store/useFilterParamsSubscriptionFund";
import { useFMSubscriptionContext } from "../../../provider/FMSubscriptionFundProvider";
import {
    aproveSubscriptionRequest,
    insertDeposit,
    insertSubscriptionRequest,
    uploadDepositFile,
} from "../../../services/subscription.service";
import {
    IActionSubscriptionBody,
    IInsertDepositBody,
    IInsertSubscriptionBody,
    IUploadDepositFileParams,
} from "../../../interfaces/subscription-actions.interface";

interface Props {
    /** Datos del SERVICIO_2 (getDetalleSuscripcion) */
    detalle: IMutualFundSubscription;
    /** Cierra el modal padre al terminar una acción transaccional */
    onFinished?: () => void;
}

/**
 * Acciones del popup "Validación de la inversión" (canal DIGITAL).
 * Sigue el mismo patrón de useConfirmAproveTreasury:
 * loader global + toast + invalidación de queries de la bandeja y del detalle.
 */
export const useDigitalSubscriptionActions = ({ detalle, onFinished }: Props) => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const { investmentRequest } = useFMSubscriptionContext();
    const { user, code: userCode } = useAuthStore();
    const queryClient = useQueryClient();
    const urlParams = useFilterParamsSubscriptionFund((state) => state.urlParams);
    const bodyRequest = useFilterParamsSubscriptionFund((state) => state.bodyRequest);

    /** "codReg": el valor de "codRegistro" que viene del SERVICIO_2 */
    const codRegServicio2 = detalle?.codRegistro || investmentRequest.codRegistro;

    const updateStatusMutation = useMutation({
        mutationFn: async (data: IActionSubscriptionBody) => {
            return aproveSubscriptionRequest(data);
        },
    });

    const insertRequestMutation = useMutation({
        mutationFn: async (data: IInsertSubscriptionBody) => {
            return insertSubscriptionRequest(data);
        },
    });

    const uploadDepositMutation = useMutation({
        mutationFn: async (data: IUploadDepositFileParams) => {
            return uploadDepositFile(data);
        },
    });

    const insertDepositMutation = useMutation({
        mutationFn: async (data: IInsertDepositBody) => {
            return insertDeposit(data);
        },
    });

    const invalidateQueries = () => {
        queryClient.invalidateQueries({ queryKey: ['getFMListSubscriptions', { urlParams, bodyRequest }, userCode] });
        queryClient.invalidateQueries({ queryKey: ['getInvestmentInfo', { codRegistro: investmentRequest.codRegistro }] });
    };

    /** SERVICIO_5 - updEstadoSuscripcion (usuario = usuario autenticado) */
    const updateEstadoSuscripcion = (estado: string) => {
        return updateStatusMutation.mutateAsync({
            codReg: codRegServicio2,
            estado,
            usuario: user,
        });
    };

    /** Flujo 0 - "Cliente Abono" = NO -> SERVICIO_5 estado 4 (ANULADO) */
    const confirmarAbonoNo = async () => {
        try {
            setLoader(true);
            await updateEstadoSuscripcion(STATUS_ACTIONS.anulado);
            toast.success("La solicitud ha sido actualizada correctamente.");
            invalidateQueries();
            onFinished?.();
        } catch {
            toast.error("No se pudo actualizar la solicitud.", { autoClose: 2000 });
        } finally {
            setLoader(false);
        }
    };

    /** Flujo 0 - "Cliente Abono" = SI + "El monto coincide" -> SERVICIO_5 estado 2 (CONFIRMADO) */
    const confirmarMontoCoincide = async () => {
        try {
            setLoader(true);
            await updateEstadoSuscripcion(STATUS_ACTIONS.aprobadoTesoreria);
            toast.success("La suscripción ha sido confirmada.");
            invalidateQueries();
            onFinished?.();
        } catch {
            toast.error("No se pudo confirmar la suscripción.", { autoClose: 2000 });
        } finally {
            setLoader(false);
        }
    };

    /**
     * Flujo 0 - "Actualizar monto registrado":
     * 1) SERVICIO_5 estado 4 (anula el registro original).
     * 2) SERVICIO_4 insertarSolicitud con estadoSuscrip 2 (validación verde)
     *    o estadoSuscrip 8 (validación roja -> POR DEVOLVER),
     *    codRegPadre = codRegistro del SERVICIO_2 e importe = monto ingresado.
     */
    const confirmarMontoActualizado = async (montoIngresado: string, esMontoValido: boolean) => {
        try {
            setLoader(true);
            await updateEstadoSuscripcion(STATUS_ACTIONS.anulado);

            await insertRequestMutation.mutateAsync({
                codigoFondo: detalle.codFondo,
                codigoParticipe: detalle.codParticipe,
                codigoApoderado: detalle.codApoderado,
                importe: montoIngresado,
                usuarioRegistro: (user || "").toUpperCase(),
                montoActualizado: 0.00,
                estadoSuscrip: esMontoValido
                    ? Number(STATUS_ACTIONS.aprobadoTesoreria)
                    : Number(STATUS_ACTIONS.porDevolver),
                codRegPadre: codRegServicio2,
                canal: CANAL_VALUES.DIGITAL,
            });

            toast.success(esMontoValido
                ? "Monto actualizado. Se generó la nueva solicitud confirmada."
                : "Monto actualizado. Se generó la nueva solicitud por devolver.");
            invalidateQueries();
            onFinished?.();
        } catch {
            toast.error("No se pudo actualizar el monto de la suscripción.", { autoClose: 2000 });
        } finally {
            setLoader(false);
        }
    };

    /**
     * Flujo 3 - "Subir nuevo voucher" -> SERVICIO_7 subirArchivoDeposito.
     * codigoDeposito y codigoSolicitud provienen del SERVICIO_2.
     * Devuelve true si la carga fue correcta (habilita el botón "Devolver").
     */
    const subirVoucher = async (file: File, codigoDeposito: string) => {
        try {
            setLoader(true);
            await uploadDepositMutation.mutateAsync({
                codigoDeposito,
                codigoSolicitud: codRegServicio2,
                file,
            });
            toast.success("El voucher se cargó correctamente.");
            return true;
        } catch {
            toast.error("No se pudo subir el voucher.", { autoClose: 2000 });
            return false;
        } finally {
            setLoader(false);
        }
    };

    /**
     * Flujo 3 - "Devolver" llama a DOS servicios en secuencia:
     * 1) SERVICIO_5 estado 9 (DEVUELTO) con codReg del SERVICIO_2.
     * 2) SERVICIO_6 insertarDeposito con los valores fijos del flujo,
     *    importe = importeSuscripcion del SERVICIO_2 y extension = última
     *    extensión del archivo subido con SERVICIO_7 (sin punto, según
     *    el contrato del servicio: "png", "pdf").
     */
    const devolver = async (fileExtension: string) => {
        try {
            setLoader(true);
            await updateEstadoSuscripcion(STATUS_ACTIONS.devuelto);

            await insertDepositMutation.mutateAsync({
                ...DIGITAL_RETURN_DEPOSIT_DEFAULTS,
                codigoSolicitud: codRegServicio2,
                importe: detalle.importeSuscripcion,
                nombreUsuario: (user || "").toUpperCase(),
                extension: fileExtension,
            });

            toast.success("La suscripción ha sido devuelta.");
            invalidateQueries();
            onFinished?.();
        } catch {
            toast.error("No se pudo devolver la suscripción.", { autoClose: 2000 });
        } finally {
            setLoader(false);
        }
    };

    return {
        confirmarAbonoNo,
        confirmarMontoCoincide,
        confirmarMontoActualizado,
        subirVoucher,
        devolver,
    };
};
