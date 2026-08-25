import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { contratosSchema, ContratosSchema } from "../../schema/contratos.schema";
import { FILTERS_CONTRATOS_DEFAULT } from "../../const";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useQueryClient } from "@tanstack/react-query";
import { agregarCirpl, agregarCrv, crearPropuesta, enviarFirma } from "../../service/contratos-comisiones.service";
import { toast } from "react-toastify";

export const useModalNuevoContrato = (
    onClose?: () => void,
    mode?: string,
    onSuccess?: () => void
) => {

    const user = useAuthStore((state) => state.user);
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();

    const {
        control, handleSubmit, formState: { isValid }, watch, setValue, reset
    } = useForm<ContratosSchema>({
        resolver: yupResolver(contratosSchema),
        defaultValues: {
            ...FILTERS_CONTRATOS_DEFAULT
        }
    });

    const crv = watch("crv");
    const cirpl = watch("cirpl");

    const setCrv = (value: boolean) => {
        setValue("crv", value, { shouldValidate: true });
    };

    const setCirpl = (value: boolean) => {
        setValue("cirpl", value, { shouldValidate: true });
    };

    const handleClose = () => {
        reset();
        onClose?.();
    };

    const onSave = async (data: ContratosSchema) => {
        try {
            setLoader(true);

            // 1. Crear la propuesta
            const hoy = new Date().toISOString().split("T")[0];
            const respPropuesta = await crearPropuesta({
                fechaPropuesta: hoy,
                destinatario: data.destinatario?? "",
                cliente: data.nombreCliente ?? "",
                regimenOferta: data.regimenOferta?? "",
                originador: data.originador?? "",
                fideicomisario: "",
                montoPrograma: data.montoAdicional?? "",
                monto1raEmision: "",
                tasa: data.comision?? "",
                plazo: data.plazo?? "",
                claseValor: "",
                destinoRecursos: "",
                rucCliente: data.ruc ?? "",
                domicilioCliente: data.domicilio ?? "",
                correoFacturacion: data.correoFacturacion ?? "",
                telefonoCliente: data.numTelefono ?? "",
                incluyeCrv: data.crv ? "S" : "N",
                incluyeConvColocacion: data.cirpl ? "S" : "N",
                usuarioCreacion: user,
                bienes: [
                    {
                        idBien: 0,
                        orden: 1,
                        descripcion: data.bienFideicometido?? ""
                    }
                ],
                representantes: [
                    {
                        idRepresentante: 0,
                        tipoDocumento: "CMR",
                        orden: 1,
                        nombre: data.nombreRepresentante ?? "",
                        cargo: "",
                        dni: data.dniRepresentante ?? "",
                        partidaElectronica: data.poderesInscritos ?? "",
                        email: data.correoFacturacion?? "",
                    },
                    ...(data.crv ? [{
                        idRepresentante: 0,
                        tipoDocumento: "CRV",
                        orden: 2,
                        nombre: data.nombreRepresentante ?? "",
                        cargo: "",
                        dni: data.dniRepresentante ?? "",
                        partidaElectronica: data.poderesInscritos ?? "",
                        email: data.correoFacturacion?? "",
                    }] : []),
                    ...(data.cirpl ? [{
                        idRepresentante: 0,
                        tipoDocumento: "CIRPL",
                        orden: 3,
                        nombre: data.nombreRepresentante ?? "",
                        cargo: "",
                        dni: data.dniRepresentante ?? "",
                        partidaElectronica: data.poderesInscritos ?? "",
                        email: data.correoFacturacion?? "",
                    }] : []),
                ],
                comisiones: {
                    comEstructuracion: "",
                    comAdministracionMensual: "",
                    comCtaBancAdicional: "",
                    comModificacionIntegral: "",
                    comAdendaOrdinaria: "",
                    comAdendaExtraordinaria: "",
                    comContratoComplement: "",
                    comEmisionAdicional: "",
                    comRepresentacion: "",
                    comTerminacion: "",
                    comEjecucion: "",
                    gastoAuditoriaAnual: "",
                    gastoBancApertura: "",
                    gastoBancMensual: "",
                    gastoCustodiaCorilSab: "",
                    gastoNotariales: "",
                    gastoRegistrales: "",
                },
                convRefValores: {
                    numCmrReferenciado: data.numContrato?? "",
                    rucCliente: data.ruc ?? "",
                    partidaElectronica: data.poderesInscritos ?? "",
                    porcentajeComExito: 0,
                },
                convColocCirpl: {
                    domicilio: data.domicilio ?? "",
                    partidaElectronica: data.poderesInscritos ?? "",
                    porcentajeTasaCascada: 0,
                    plazoAcreditacionDias: Number(data.plazo?? 0),
                },
            });

            const idPropuesta = respPropuesta.idPropuesta;
            const numReferenciado = respPropuesta.numPropuesta

            // 2. Si CRV está activo
            if (data.crv) {
                await agregarCrv(idPropuesta, {
                    numCmrReferenciado: numReferenciado,
                    rucCliente: data.ruc ?? "",
                    partidaElectronica: data.poderesInscritos ?? "",
                    porcentajeComExito: parseFloat(data.comision ?? "0") || 0,
                });
            }

            // 3. Si CIRPL está activo
            if (data.cirpl) {
                await agregarCirpl(idPropuesta, {
                    domicilio: data.domicilio ?? "",
                    partidaElectronica: data.poderesInscritos ?? "",
                    porcentajeTasaCascada: 0,
                    plazoAcreditacionDias: Number(data.plazo?? 0),
                });
            }

            // 4. Enviar a firma
            const tipos: string[] = ["CMR"];
            if (data.crv) tipos.push("CRV");
            if (data.cirpl) tipos.push("CIRPL");

            await enviarFirma(idPropuesta, { tipos });

            toast.success('Contrato creado exitosamente');
            queryClient.invalidateQueries({ queryKey: ["contratos-comisiones"] });
            handleClose();
            onSuccess?.();

        } catch (error) {
            toast.error('Error al crear el contrato');
            console.log("ERROR: ", error);
        } finally {
            setLoader(false);
        }
    };

    return {
        handleClose,
        control,
        handleSave: handleSubmit(onSave),
        isValid,
        crv,
        cirpl,
        setCrv,
        setCirpl
    };

};