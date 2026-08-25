import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { CreateAppraisalBody } from "../../interface/asset-management.interface";
import { tasacionSchema, TasacionSchemaaType } from "../../schemas/new-tasacion.schema";
import { registerAppraisalAssetManagement } from "../../services/asset-management.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { FileStatus } from "@ui/BoxDropzone/interfaces/dropzone.interface";


export const useModalAddTasacion = (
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
		} = useForm<TasacionSchemaaType>({
			resolver: yupResolver(tasacionSchema),
			defaultValues: {
				tasadorName: "",
				tasacionDate: null,
				valueMarket: "",
				vencimientoTasacionDate: null,
				valorRemate: "",
				tipoCambio: "",
				partidaRegistral: "",
				notaria: "",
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

	const onSave = async (data: TasacionSchemaaType) => {

		const payload: CreateAppraisalBody = {
			assetRegistrationId: 0,
			appraiserName: data.tasadorName,
			appraisalDate: data.tasacionDate,
			expirationDate: data.vencimientoTasacionDate,
			marketValue: Number(data.valueMarket),
			auctionValue: Number(data.valorRemate),
			currency: Number(data.tipoCambio) === 0? "PEN": "USD",
			exchangeRate: Number(data.tipoCambio),
			appraisalType: "",
			registryCode: data.partidaRegistral,
			notaryName: data.notaria,
			companyCode: companyCode
		};

		if (mode == 'standalone') {
			payload.assetRegistrationId = Number(assetId);
			
			setLoader(true);
			try {
				payload.typeRegister = "FLOW";
				const res = await registerAppraisalAssetManagement({...payload, documents: selectedFiles});
				if (res.status) throw new Error(res.message || "Error al registrar tasación");
				toast.success("Se registró la tasación correctamente");
				onClose?.();
				reset();
				setSelectedFiles([]);
				if (typeof onSuccess === "function") {
					onSuccess();
				}
			} catch (error) { 
				console.error('Error al guardar la tasacion', error);
				toast.error(error.message);
			} finally {
				setLoader(false);
			}
		} else {
			payload.typeRegister = "INIT";
			setAppraisalData?.(payload);
			setAppraisalDocuments?.(selectedFiles);
			onClose?.();
			reset();
			setSelectedFiles([]);
		}	
		
	};	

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
		companyCode,
		reset,
	};
};