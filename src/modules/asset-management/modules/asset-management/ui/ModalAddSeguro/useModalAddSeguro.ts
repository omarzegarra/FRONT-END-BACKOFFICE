import { useLoaderStore } from "@global/store/loader/useLoader";
import { yupResolver } from "@hookform/resolvers/yup";
import { FileStatus } from "@ui/BoxDropzone/interfaces/dropzone.interface";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { CreateSeguroBody } from "../../interface/asset-management.interface";
import { seguroSchema, SeguroSchemaType } from "../../schemas/new-seguro.schema";
import { toast } from "react-toastify";

export const useModalAddSeguro = (
    onClose?: () => void, 
    companyCode?: number, 
    setSeguroData?: (data: CreateSeguroBody) => void, 
    setSeguroDocuments?: (files: File[]) => void,
    mode?: string,
    assetId?: string
) => {
    
    const { 
            control,
            handleSubmit,
            formState: { isValid },
            reset,
        } = useForm<SeguroSchemaType>({
            resolver: yupResolver(seguroSchema),
            defaultValues: {
                securityCompany: "",
                numberPoliza: "",
                startDate: null,
                endDate: null,
            },
            mode: "onChange",
    });

    const setLoader = useLoaderStore((state) => state.setLoader);
    const [fileStatuses] = useState<Record<string, FileStatus>>({});

    const MAX_FILES = 5;
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

    const fileKey = (f: File) => `${f.name}-${f.size}-${f.lastModified}`;

    const addFiles = (incoming: File[]) => {
        const pdfs = incoming.filter(f => f.type === "application/pdf");

        setSelectedFiles(prev => {
            const map = new Map(prev.map(f => [fileKey(f), f]));
            pdfs.forEach(f => map.set(fileKey(f), f));
            return Array.from(map.values()).slice(0, MAX_FILES);
        });
    };

    const previewFile = (file: File) => {
        const url = URL.createObjectURL(file);
        window.open(url, "_blank", "noopener,noreferrer");
        setTimeout(() => URL.revokeObjectURL(url), 30000);
    };

    const onSave = async (data: SeguroSchemaType) => {
        const payload: CreateSeguroBody = {
            assetRegistrarionId: 0,
            securityCompany: data.securityCompany,
            numberPoliza: data.numberPoliza,
            startDate: data.startDate,
            endDate: data.endDate,
            companyCode: companyCode
        };

        if (mode === "standalone") {
            payload.assetRegistrarionId = Number(assetId);
            setLoader(true);
            try {
                toast.success("Se registró la póliza correctamente");
                onClose?.();
                reset();
                setSelectedFiles([]);
            } catch (error) {
                toast.error("Error al guardar la póliza");
            } finally {
                setLoader(false);
            }
        } else {
            setSeguroData?.(payload);
            setSeguroDocuments?.(selectedFiles);
            onClose?.();
            reset();
            setSelectedFiles([]);
        }
    };	

    return {
        control,
        handleSave: handleSubmit(onSave),
        isValid,
        setSelectedFiles,
        selectedFiles,
        addFiles,
        previewFile,
        fileStatuses,
        reset,
    };
};