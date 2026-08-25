import { useForm } from "react-hook-form";
import { CreateAppraisalBody, CreateSeguroBody } from "../../interface/asset-management.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useEffect, useState } from "react";
import { FileStatus } from "@ui/BoxDropzone/interfaces/dropzone.interface";
import { registerSeguroAssetManagement, updatePatrimonyDocuments } from "../../services/asset-management.service";
import { toast } from "react-toastify";
import { AssetManagementSchemaType } from "../../schemas/new-register.schema";

export const useModalRegularizacion = (
    onClose?: () => void, 
    companyCode?: number, 
    setAppraisalData?: (data: CreateAppraisalBody) => void, 
    setAppraisalDocuments?: (files: File[]) => void,
    mode?: string,
    assetId?: string,
    onSuccess?: () => void
) => {
    
    const { 
            control,
            handleSubmit,
            formState: { isValid },
            watch,
            setValue,
            reset,
        } = useForm<AssetManagementSchemaType>({
            defaultValues: {},
            mode: "onChange",
    });

    const setLoader = useLoaderStore((state) => state.setLoader);

    const [fileStatuses] = useState<Record<string, FileStatus>>({});
    const [seguroData, setSeguroData] = useState<CreateSeguroBody | null>(null);
    const [seguroDocuments, setSeguroDocuments] = useState<File[]>([]);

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

    useEffect(() => {
            if (seguroData) setValue('polizaSeguroCheck', true, { shouldValidate: true });
    }, [seguroData]);
    
    useEffect(() => {
        setValue('polizaSeguroFile', seguroDocuments[0] ?? null, { shouldValidate: true });
    }, [seguroDocuments]);

    const onSave = async (data: AssetManagementSchemaType) => {
        if (!assetId) {
            toast.error("No se encontró el ID del activo");
            return;
        }

        const body = {
            partidaRegistral: data.registryRecordFile ?? null,
            accountingCertFile: data.accountingCertFile ?? null,
            literalCopyFile: data.literalCopyFile ?? null,
            insurancePolicyFile: data.polizaSeguroFile ?? null,
        };

        setLoader(true);
        try {
            const res = await updatePatrimonyDocuments(Number(assetId), String(companyCode), body);
            if (res.status) throw new Error(res.message || "Error al actualizar documentos");

            if (seguroData && seguroDocuments.length > 0) {
                const seguroRes = await registerSeguroAssetManagement({
                    ...seguroData,
                    assetRegistrarionId: Number(assetId),
                    documents: seguroDocuments,
                    companyCode: companyCode
                });

                if (seguroRes.status) {
                    throw new Error(seguroRes?.message || "Error al registrar el seguro");
                }
            }

            toast.success(res.message);
            onClose?.();
            reset();
            setSelectedFiles([]);
            if (typeof onSuccess === "function") {
                onSuccess();
            }
        } catch (error: any) {
            toast.error(error.message || "Ocurrió un error en la actualización");
        } finally {
            setLoader(false);
        }
    };

    useEffect(() => {
		const registryRecordCheck = watch("registryRecordCheck");
		if (!registryRecordCheck) {
			setValue("registryRecordFile", null);
		}
	}, [watch("registryRecordCheck")]);

    useEffect(() => {
		const accountingCertCheck = watch("accountingCertCheck");
		if (!accountingCertCheck) {
			setValue("accountingCertFile", null);
		}
	}, [watch("accountingCertCheck")]);

    useEffect(() => {
		const literalCopyCheck = watch("literalCopyCheck");
		if (!literalCopyCheck) {
			setValue("literalCopyFile", null);
		}
	}, [watch("literalCopyCheck")]);

    useEffect(() => {
		const polizaSeguroCheck = watch("polizaSeguroCheck");
		if (!polizaSeguroCheck) {
			setValue("polizaSeguroFile", null);
			setSeguroData(null);
			setSeguroDocuments([]);
		}
	}, [watch("polizaSeguroCheck")]);


    return {
        control,
        handleSave: handleSubmit(onSave),
        isValid,
        watch,
        setValue,
        setSelectedFiles,
        selectedFiles,
        addFiles,
        previewFile,
        fileStatuses,
        setSeguroData,
		setSeguroDocuments,
        reset,
        seguroData,
		seguroDocuments,
    };
};