import { yupResolver } from "@hookform/resolvers/yup"
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form"
import { archivoSchema, ArchivoSchemaType } from "../../schema/archivo.schema";
import { registrarDocumento } from "../../service/mantenimiento-fideicomiso.service";
import { toast } from "react-toastify";

export const useModalSubirArchivoMantenimientoFideicomiso = (onClose?: () => void, companyCode?: number, open?: boolean) => {

    const { control, handleSubmit, reset, formState: { isValid }} = useForm<ArchivoSchemaType>({
        resolver: yupResolver(archivoSchema),
        mode: "onChange",
        defaultValues: {}
    });

    const queryClient = useQueryClient();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const MAX_FILES = 5;

    const fileKey = (f: File) => `${f.name}-${f.size}-${f.lastModified}`;

    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

    const addFiles = (incoming: File[]) => {
        const pdfs = incoming.filter(f => f.type === "application/pdf");
        setSelectedFiles(prev => {
            const map = new Map(prev.map(f => [fileKey(f), f]));
            pdfs.forEach(f => map.set(fileKey(f), f));
            return Array.from(map.values()).slice(0, MAX_FILES);
        });
    };

    const removeFile = (index: number) => {
        setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    };


    const onSubmit = async () => {
        if (!selectedFiles.length) return;
        setIsSubmitting(true);

        try {
            const request = {
                idProp: Number(companyCode),
                idCliente: 0,
                tipoFide: "",
                usuario: "admin"
            };

            for (const file of selectedFiles) {
                await registrarDocumento(request, file);
            }
            toast.success("Documentos registrados correctamente");
            queryClient.invalidateQueries();
            onClose?.();
        } catch (error) {
            console.error("Error subiendo archivo", error);
            toast.error("Error al subir documentos");
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        handleSubmit: handleSubmit(onSubmit),
        setSelectedFiles,
        selectedFiles,
        isValid,
        isSubmitting,
        addFiles,
        removeFile,
        canSubmit: selectedFiles.length > 0 && !isSubmitting,
    }
}