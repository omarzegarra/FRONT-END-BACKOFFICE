import { useModal } from "@global/hooks/useModal";
import { useLoaderStore } from "@global/store/loader/useLoader"
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { CrearCuentaMaestraCargaMasivaPayload, ICargaMasivaResultItem } from "../../interface/plan-contable-maestro.interface";
import { downloadTemplateCuentasMaestras, saveCargaMasivaCuentasMaestras, validarCargaMasivaCuentasMaestras } from "../../service/plan-contable-maestro.service";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useModalCargaMasiva = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const queryClient = useQueryClient();
    const confirmModal = useModal();

    const [ resultItems, setResultItems ] = useState<ICargaMasivaResultItem[]>([]);
    const [ hasValidated, setHasValidated ] = useState(false);

    const validItems = resultItems.filter((i) => i.esValido);
    const invalidItems = resultItems.filter((i) => !i.esValido);

    const user = useAuthStore((state) => state.user);

    const { mutateAsync: mutateValidar, isPending: isValidating } = useMutation({
        mutationFn: async (body: FormData) => {
            setLoader(true);
            return validarCargaMasivaCuentasMaestras(body);
        },
        onSuccess: (data) => {
            setResultItems(data.data?? []);
            setHasValidated(true);
            toast.success(data.message?? "Archivo validado correctamente");
        },
        onError: (error: any) => {
            toast.error(error?.message?? "Error al validar el archivo");
        },
        onSettled: () => setLoader(false)
    });

    const buildCargaRequest = (
        rows: ICargaMasivaResultItem[]
    ): CrearCuentaMaestraCargaMasivaPayload[] => {
        return rows
        .filter((row) => row.esValido)
        .map((row) => ({
            rubro: row.rubro!,
            cuenta: row.cuenta!,
            scta: row.scta!,
            auxl: row.auxl!,
            subaux: row.subaux!,
            subau1: row.subau1!,
            nombreCuenta: row.nombreCuenta,
            tipoCuenta: row.tipoCuenta,
            moneda: row.moneda ?? null,
            seUtiliza: row.seUtiliza ?? null,
            eeff: row.eeff ?? null,
            corriente: row.tipoCorriente ?? null,   // renombrar aquí
            cod: row.cod ?? null,
            signoEeff: row.signoEeff ?? null,
            tipoPcge: row.tipoPcge ?? null,
            usuarioCreacion: user,
        }));
    };

    const canStartCarga =
        hasValidated &&
        resultItems.length > 0 &&
        resultItems.every((row) => row.esValido);

    const { mutateAsync: mutateGuardar, isPending: isSaving } = useMutation({
        mutationFn: async () => {
            setLoader(true);

            if (!canStartCarga) {
            throw new Error("Corrige las filas inválidas antes de cargar");
            }

            const payload = buildCargaRequest(resultItems);

            if (payload.length === 0) {
            throw new Error("No hay cuentas válidas para cargar");
            }

            return saveCargaMasivaCuentasMaestras(payload);
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ["get-cuentas-maestras"] });
            toast.success(data.message?? "Carga masiva realizada correctamente");
            confirmModal.closeModal();
            handleReset();
        },
        onError: (error: any) => {
            toast.error(error?.message?? "Error al realizar la carga masiva");
        },
        onSettled: () => setLoader(false),
    });

    const handleValidar = async (file: File) => {
        const formData = new FormData();
        formData.append("file", file);
        await mutateValidar(formData);
    }

    const handleIniciarCarga = () => confirmModal.openModal();

    const handleConfirmarCarga = async () => {
        await mutateGuardar();
    };

    const handleDownloadTemplate = async () => {
        try {
            setLoader(true);
            const response = await downloadTemplateCuentasMaestras();
            const blob = response.data;
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "formato_plan_contable_maestro.xlsx";
            link.click();
            window.URL.revokeObjectURL(url);
        } catch (error: any) {
            toast.error(error?.message?? "Error al descargar el formato");
        } finally {
            setLoader(false);
        }
    };

    const handleReset = () => {
        setResultItems([]);
        setHasValidated(false);
    };

    return {
        resultItems,
        validItems,
        invalidItems,
        hasValidated,
        isValidating,
        isSaving,
        confirmModal,
        handleValidar,
        handleIniciarCarga,
        handleConfirmarCarga,
        handleDownloadTemplate,
        handleReset,
        canStartCarga
    };
};