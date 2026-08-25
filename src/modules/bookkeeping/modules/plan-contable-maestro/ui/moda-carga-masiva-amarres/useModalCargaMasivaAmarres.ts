import { useModal } from "@global/hooks/useModal";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { cargarExcelAmarres, validarExcelAmarres } from "../../service/amarres.service";
import { toast } from "react-toastify";

interface IAmarreResultItem {
    fila: number;
    ctactb: string;
    ctaama: string | null;
    ctarel: string | null;
    esValido: boolean;
    estado?: string;
    mensaje: string;
}

export const useModalCargaMasivaAmarres = () => {
    const setLoader = useLoaderStore(s => s.setLoader);
    const queryClient = useQueryClient();
    const confirmModal = useModal();

    const [resultItems, setResultItems] = useState<IAmarreResultItem[]>([]);
    const [hasValidated, setHasValidated] = useState(false);
    const [fileGuardar, setFileGuardar] = useState<File | null>(null);

    const validItems   = resultItems.filter(i => i.esValido);
    const invalidItems = resultItems.filter(i => !i.esValido);

    const { mutateAsync: mutateValidar, isPending: isValidating } = useMutation({
        mutationFn: async (body: FormData) => {
            setLoader(true);
            return validarExcelAmarres(body);
        },
        onSuccess: (data) => {
            setResultItems(data.data ?? []);
            setHasValidated(true);
        },
        onError: (error: any) => {
            toast.error(error?.message ?? 'Error al validar el archivo');
        },
        onSettled: () => setLoader(false),
    });

    const { mutateAsync: mutateGuardar, isPending: isSaving } = useMutation({
        mutationFn: async () => {
            setLoader(true);
            const form = new FormData();
            if (fileGuardar) form.append('file', fileGuardar);
            return cargarExcelAmarres(form);
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['get-amarres'] });
            toast.success(data.message ?? 'Carga masiva completada');
            confirmModal.closeModal();
            handleReset();
        },
        onError: (error: any) => {
            toast.error(error?.message ?? 'Error al realizar la carga masiva');
        },
        onSettled: () => setLoader(false),
    });

    const canStartCarga = hasValidated && resultItems.length > 0 && invalidItems.length === 0;

    const handleValidar = async (file: File) => {
        setFileGuardar(file);
        const form = new FormData();
        form.append('file', file);
        await mutateValidar(form);
    };

    const handleIniciarCarga   = () => confirmModal.openModal();
    const handleConfirmarCarga = async () => mutateGuardar();
    const handleReset = () => {
        setResultItems([]);
        setHasValidated(false);
        setFileGuardar(null);
    };

    return {
        validItems, invalidItems, hasValidated,
        isValidating, isSaving, confirmModal, canStartCarga,
        handleValidar, handleIniciarCarga, handleConfirmarCarga, handleReset,
    };
};