import { useState } from "react";
import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useUpdateEffect } from "@global/hooks/useUpdateEffect";
import {
    IMutualFundAmountCalc,
    IMutualFundSubscription,
    IMutualFundSubscriptionDeposit,
    IMutualFundSubscriptionDetails,
} from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { getInvestmentInfoFondoMutuo } from "modules/mutual-funds/services/mutual-funds.service";
import { DIGITAL_MODE_BY_STATUS, MONTO_MINIMO_VALIDACION } from "modules/mutual-funds/const";
import { getFileExtension } from "modules/mutual-funds/utils";
import { useFMSubscriptionContext } from "../../../provider/FMSubscriptionFundProvider";
import {
    DigitalEstadoMonto,
    DigitalPendingAction,
    DigitalSubscriptionMode,
    DigitalValidationFormValues,
} from "../../../interfaces/digital-subscription.interface";
import { useDigitalSubscriptionActions } from "./useDigitalSubscriptionActions";

export const useModalDigitalSubscription = (onClose: () => void) => {
    const { investmentRequest } = useFMSubscriptionContext();

    /** El modo se resuelve con el Estado del registro de la FILA (bandeja) */
    const rowStatus = (investmentRequest?.descEstSuscripcion || "").trim().toUpperCase();
    const mode: DigitalSubscriptionMode = DIGITAL_MODE_BY_STATUS[rowStatus] ?? "CONSULTA";

    /* ===== SERVICIO_2 - getDetalleSuscripcion (misma queryKey que ModalInvestmentInfo) ===== */
    const { data, isFetching: isFetchingInfo } = useQuery<IMutualFundSubscriptionDetails>({
        queryKey: ['getInvestmentInfo', { codRegistro: investmentRequest.codRegistro }],
        queryFn: async () => {
            const raw = await getInvestmentInfoFondoMutuo(investmentRequest.codRegistro);
            return raw.data;
        },
        enabled: (investmentRequest && !!investmentRequest.codRegistro),
        initialData: {
            datos: {} as IMutualFundSubscription,
            depositos: [] as IMutualFundSubscriptionDeposit[],
            calculoImporte: {} as IMutualFundAmountCalc,
        },
    });

    const detalle = data.datos;
    /** Voucher: primer depósito del SERVICIO_2 (codDeposito / codRegistro / fileExt) */
    const deposito = data.depositos?.[0] ?? null;

    /* ===== Formulario "En revisión" (React Hook Form, patrón del proyecto) ===== */
    const { control, watch, setValue } = useForm<DigitalValidationFormValues>({
        defaultValues: {
            abono: "",
            estadoMonto: "",
            montoAbonado: "",
        },
        mode: "all",
    });

    const abono = watch("abono");
    const estadoMonto = watch("estadoMonto");
    const montoAbonado = watch("montoAbonado");

    const [isUpdateAmountExpanded, setIsUpdateAmountExpanded] = useState(false);
    const [isMontoValidado, setIsMontoValidado] = useState(false);
    const [isMontoValido, setIsMontoValido] = useState(false);
    const [isVoucherUploaded, setIsVoucherUploaded] = useState(false);
    const [uploadedFileName, setUploadedFileName] = useState("");
    const [uploadedExtension, setUploadedExtension] = useState("");
    const [pendingAction, setPendingAction] = useState<DigitalPendingAction | null>(null);

    const resetMontoValidation = () => {
        setIsUpdateAmountExpanded(false);
        setIsMontoValidado(false);
        setIsMontoValido(false);
        setValue("montoAbonado", "");
    };

    /** Al cambiar ¿Cliente abonó? se ocultan y resetean los checks y el monto */
    useUpdateEffect(() => {
        setValue("estadoMonto", "");
        resetMontoValidation();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [abono]);

    /** Checks excluyentes: "El monto coincide" XOR "Actualizar monto registrado" */
    const handleToggleEstadoMonto = (value: DigitalEstadoMonto) => {
        const next: DigitalEstadoMonto = estadoMonto === value ? "" : value;
        setValue("estadoMonto", next);
        // Al deseleccionar "Actualizar monto registrado" se rehabilita la validación y se limpia el dato
        resetMontoValidation();
    };

    /** Método "Validar Monto": verde si monto > MONTO_MINIMO_VALIDACION (10 000) */
    const validarMonto = () => {
        const monto = Number(montoAbonado);
        if (!montoAbonado || Number.isNaN(monto) || monto <= 0) {
            toast.error("Ingrese un monto válido.");
            return;
        }
        setIsMontoValido(monto > MONTO_MINIMO_VALIDACION);
        // Tras validar: campo no editable y "Validar" deshabilitado
        setIsMontoValidado(true);
    };

    /* ===== Acciones (SERVICIO_4 / SERVICIO_5 / SERVICIO_7) ===== */
    const actions = useDigitalSubscriptionActions({ detalle, onFinished: onClose });

    /**
     * "Confirmar" de la card "En revisión":
     * - abonó = NO           -> confirmación -> SERVICIO_5 estado 4.
     * - abonó = SI + COINCIDE -> confirmación -> SERVICIO_5 estado 2.
     * - abonó = SI + ACTUALIZAR -> primer click EXPANDE la card "Actualizar monto".
     */
    const requestReviewConfirm = () => {
        if (abono === "SI" && estadoMonto === "ACTUALIZAR") {
            setIsUpdateAmountExpanded(true);
            return;
        }
        if (abono === "NO") {
            setPendingAction({ tipo: "confirmar", run: actions.confirmarAbonoNo });
            return;
        }
        if (abono === "SI" && estadoMonto === "COINCIDE") {
            setPendingAction({ tipo: "confirmar", run: actions.confirmarMontoCoincide });
        }
    };

    /**
     * Botón de la card "Actualizar monto":
     * - Validación verde -> "Confirmar" -> SERVICIO_5 estado 4 + SERVICIO_4 estadoSuscrip 2.
     * - Validación roja  -> "Devolver"  -> SERVICIO_5 estado 4 + SERVICIO_4 estadoSuscrip 8.
     */
    const requestUpdateAmountAction = () => {
        if (!isMontoValidado) return;
        if (isMontoValido) {
            setPendingAction({
                tipo: "confirmar",
                run: () => actions.confirmarMontoActualizado(montoAbonado, true),
            });
            return;
        }
        setPendingAction({
            tipo: "devolver",
            run: () => actions.confirmarMontoActualizado(montoAbonado, false),
        });
    };

    /** Modo DEVOLUCION: "Devolver" -> confirmación -> SERVICIO_5 estado 9 + SERVICIO_6 */
    const requestDevolver = () => {
        setPendingAction({ tipo: "devolver", run: () => actions.devolver(uploadedExtension) });
    };

    /** Modo DEVOLUCION: carga del nuevo voucher (SERVICIO_7) */
    const handleUploadVoucher = async (file: File) => {
        const ok = await actions.subirVoucher(file, deposito?.codigoDeposito ?? "0");
        if (ok) {
            setIsVoucherUploaded(true);
            setUploadedFileName(file.name);
            // Extensión para el SERVICIO_6 (insertarDeposito) al devolver
            setUploadedExtension(getFileExtension(file.name));
        }
        return ok;
    };

    const cancelPendingAction = () => setPendingAction(null);

    const handleConfirmPendingAction = async () => {
        if (!pendingAction) return;
        const action = pendingAction;
        setPendingAction(null);
        await action.run();
    };

    /* ===== Reglas de visibilidad / habilitación ===== */
    const showUpdateAmountSection = mode === "VALIDACION"
        && abono === "SI"
        && estadoMonto === "ACTUALIZAR"
        && isUpdateAmountExpanded;

    // Un solo "Confirmar" visible: al expandir "Actualizar monto" se oculta el de "En revisión"
    const showReviewConfirmButton = !showUpdateAmountSection;

    const isReviewConfirmEnabled = abono === "NO"
        || (abono === "SI" && (estadoMonto === "COINCIDE" || estadoMonto === "ACTUALIZAR"));

    const isValidarEnabled = !isMontoValidado && !!montoAbonado;

    /** Código de Registro de la fila padre (numérico o numérico + "-1") para el título del popup */
    const codigoDisplay = investmentRequest?.codRegistroDisplay || investmentRequest?.codRegistro || "";

    return {
        // Datos
        mode,
        rowStatus,
        detalle,
        deposito,
        codigoDisplay,
        isFetchingInfo,
        // Formulario "En revisión"
        control,
        abono,
        estadoMonto,
        handleToggleEstadoMonto,
        isReviewConfirmEnabled,
        showReviewConfirmButton,
        requestReviewConfirm,
        // Card "Actualizar monto"
        showUpdateAmountSection,
        isMontoValidado,
        isMontoValido,
        isValidarEnabled,
        validarMonto,
        requestUpdateAmountAction,
        // Modo DEVOLUCION
        isVoucherUploaded,
        uploadedFileName,
        handleUploadVoucher,
        requestDevolver,
        // Confirmación adicional
        pendingAction,
        cancelPendingAction,
        handleConfirmPendingAction,
    };
};
