import { useFieldArray, useForm } from "react-hook-form";
import { assetManagementSchema, AssetManagementSchemaType } from "../../schemas/new-register.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { formatProductAsset } from "../../../../adapter/format-product-asset.adapter";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useGetCurenciesListPatrimony } from "modules/asset-management/hooks/useGetCurenciesListPatrimony";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { registerAppraisalAssetManagement, registerPatrimonyAssetManagement, registerSeguroAssetManagement, updatePatrimonyAssetManagement } from "../../services/asset-management.service";
import { CreateAppraisalBody, CreateSeguroBody, RegisterPatrimonyBody } from "../../interface/asset-management.interface";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { formatPatrimonyAssetAdapter } from "../../adapter/format-patrimony-asset.adapter";
import { useQueryParamsAssetStore } from "../../store/useQueryParamsAssetStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useSearchOwnersPatrimony } from "modules/asset-management/hooks/useSearchOwnersPatrimony";
import { useGenerateCompanyCode } from "modules/asset-management/hooks/useGenerateCompanyCode";
import ubigeoJson from '../../../../../../data/ubigeo.json';
import { useGetNewTypePatrimonies } from "modules/asset-management/hooks/useGetNewTypePatrimonies";
import dayjs from "dayjs";
import { useAssetRegistrationShowUpdate } from "./useAssetRegistrationShowUpdate";

const VEHICLE_ASSET_CODES = new Set(["04"]);
const MUEBLE_ASSET_CODES = new Set(["06"]);
const INMUEBLE_ASSET_CODES = new Set(["02"]);
const TERRENO_ASSET_CODES = new Set(["01"]);

export const useModalNewRegisterAsset = (onClose?: () => void, companyCode?: number, assetToEdit?: any, open?: boolean) => {

	const { control, handleSubmit, formState: { isValid }, watch, setValue, reset, trigger } = useForm<AssetManagementSchemaType>({
		resolver: yupResolver(assetManagementSchema),
		defaultValues: {
			productCode: "",
			subCode: "",
			assetCode: "",
			transactionCode: "",
			ownerDocument: "",
			percentageOwnership: "",
			currencyType: "",
			commercialValue: "",
			assetDetail: "",
			assetDescription: "",
			assetDepreciationValue: "",
			assetRevaluationValue: "",
			assetPlaca: "",

			registryRecordCheck: false,
			registryRecordFile: null,

			appraisalCheck: false,
			appraisalFile: null,

			accountingCertCheck: false,
			accountingCertFile: null,
			
			literalCopyCheck: false,
			literalCopyFile: null,

			polizaSeguroCheck: false,
			polizaSeguroFile: null,
			
			owners: [],
			provincia: "",
			departamento: "",
			distrito: "",
			ownerUbigeo: "",
			fechaIngreso: null,
			countryCode: ""
		}
	});

	const setLoader = useLoaderStore((state) => state.setLoader);
	const userCode = useAuthStore((state) => state.code);
	const queryClient = useQueryClient();

	const [departamentos, setDepartamentos] = useState<string[]>([]);
	const [provincias, setProvincias] = useState<string[]>([]);
	const [distritos, setDistritos] = useState<string[]>([]);
	const [appraisalData, setAppraisalData] = useState<CreateAppraisalBody | null>(null);
	const [appraisalDocuments, setAppraisalDocuments] = useState<File[]>([]);
	const [seguroData, setSeguroData] = useState<CreateSeguroBody | null>(null);
	const [seguroDocuments, setSeguroDocuments] = useState<File[]>([]);

	const [searchOwner, setSearchOwner] = useState("");
	const [searchDepartamento, setSearchDepartamento] = useState("");
	const [searchProvincia, setSearchProvincia] = useState("");
	const [searchDistrito, setSearchDistrito] = useState("");
	const isEdit = !!assetToEdit;
	const [isLegalEntitySelected, setIsLegalEntitySelected] = useState(false);
	const [isLegalEntityChecked, setIsLegalEntityChecked] = useState(false);
	const [isTasacionEntityChecked, setIsTasacionEntityChecked] = useState(false);
	
	const { fields: ownersFields, append: appendOwner, remove: removeOwner } = useFieldArray({ control, name: 'owners', });

	const watchAssetCode = watch("assetCode");
	const watchOwners = watch("owners") ?? [];

	const { data: resp } = useGenerateCompanyCode(companyCode);
	const { isFetchingProductList, productList } = useGetNewTypePatrimonies();
	const { currenciesList } = useGetCurenciesListPatrimony();
	const { ownersSearchList, ownersSearchListRaw, isFetchingSearchOwners } = useSearchOwnersPatrimony(searchOwner);

	// flags para optimizar edicion
	const [appraisalModified, setAppraisalModified] = useState(false);
	const [seguroModified, setSeguroModified] = useState(false);
	const [filesModified, setFilesModified] = useState({
		registryRecord: false,
		appraisal: false,
		accountingCert: false,
		literalCopy: false,
		polizaSeguro: false,
	});

	const filteredOwnersList = useMemo(() => {
		if (!ownersSearchListRaw?.length || !ownersSearchList?.length) return [];

		const rawOwnerMap = new Map(
			ownersSearchListRaw.map((r) => [String(r.id), r])
		);

		return ownersSearchList.filter((opt) => {
			const rawOwner = rawOwnerMap.get(opt.value);

			if (!rawOwner) return true;

			const isLegalEntity = rawOwner.typeDocument === "6" && (rawOwner.code?.startsWith("2") || false);

			return isLegalEntityChecked ? isLegalEntity : !isLegalEntity;
		});
	}, [ownersSearchList, ownersSearchListRaw, isLegalEntityChecked]);

	const isFetchingSearchDepartamentos = false;
	const isFetchingSearProvincias = false;
	const isFetchingSearchDistritos = false;

	const countriesList = [
		{ label: 'Perú (PE)', value: 'PE' },
		{ label: 'Otros', value: 'OT' },
	];

	const urlParams = useQueryParamsAssetStore((state) => state.urlParams);
	const bodyRequest = useQueryParamsAssetStore((state) => state.bodyRequest);


	useEffect(() => {
		const dptos = [...new Set(ubigeoJson.map(u => u.NOMBDEP))].sort();
		setDepartamentos(dptos);
	}, []);

	const departamento = watch("departamento");
	const provincia = watch("provincia");
	const distrito = watch("distrito");

	useEffect(() => {
		if (!departamento) {
			setProvincias([]);
			setValue("provincia", "");
			setValue("distrito", "");
			setDistritos([]);
			return;
		}
		
		const provs = [...new Set(
			ubigeoJson
				.filter(u => u.NOMBDEP.trim() === departamento.trim())
				.map(u => u.NOMBPROV.trim())
		)].sort();
		
		setProvincias(provs);
		
		const currentProvincia = watch("provincia");
		if (currentProvincia && !provs.includes(currentProvincia)) {
			setValue("provincia", "");
			setValue("distrito", "");
			setDistritos([]);
		}
	}, [departamento]);

	useEffect(() => {
		if (!departamento || !provincia) {
			setDistritos([]);
			setValue("distrito", "");
			return;
		}
		
		const dists = [...new Set(
			ubigeoJson
				.filter(u => 
					u.NOMBDEP.trim() === departamento.trim() && 
					u.NOMBPROV.trim() === provincia.trim()
				)
				.map(u => u.NOMBDIST.trim())
		)].sort();
		
		setDistritos(dists);
		
		const currentDistrito = watch("distrito");
		if (currentDistrito && !dists.includes(currentDistrito)) {
			setValue("distrito", "");
		}
	}, [departamento, provincia]);

	useEffect(() => {
		if (!departamento || !provincia || !distrito) return;
		
		const found = ubigeoJson.find(u => 
			u.NOMBDEP.trim() === departamento.trim() && 
			u.NOMBPROV.trim() === provincia.trim() && 
			u.NOMBDIST.trim() === distrito.trim()
		);
		
		if (found) {
			setValue("ownerUbigeo", found.IDDIST.trim());
		}
	}, [departamento, provincia, distrito]);

	useEffect(() => {
		if (isEdit) return;
		const payload = resp?.data;
		if (!payload) return;

		setValue('productCode', payload.code ?? '', { shouldValidate: true });
		setValue('subCode', payload.subCode ?? '', { shouldValidate: true });
	}, [resp, setValue, isEdit]);

	useEffect(() => {
		if (!watchAssetCode) return;
		const product = formatProductAsset(watchAssetCode);
		setValue("transactionCode", product.transactionCode, { shouldValidate: true });
	}, [watchAssetCode, setValue]);

	useEffect(() => {
		if (appraisalData) setValue('appraisalCheck', true, { shouldValidate: true });
	}, [appraisalData]);

	useEffect(() => {
		setValue('appraisalFile', appraisalDocuments[0] ?? null, { shouldValidate: true });
	}, [appraisalDocuments]);

	useEffect(() => {
		if (seguroData) setValue('polizaSeguroCheck', true, { shouldValidate: true });
	}, [seguroData]);

	useEffect(() => {
		setValue('polizaSeguroFile', seguroDocuments[0] ?? null, { shouldValidate: true });
	}, [seguroDocuments]);

	useEffect(() => {
		const registryRecordCheck = watch("registryRecordCheck");
		if (!registryRecordCheck) {
			setValue("registryRecordFile", null);
		}
	}, [watch("registryRecordCheck")]);

	useEffect(() => {
		const appraisalCheck = watch("appraisalCheck");
		if (!appraisalCheck) {
			setValue("appraisalFile", null);
			setAppraisalData(null);
			setAppraisalDocuments([]);
		}
	}, [watch("appraisalCheck")]);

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

	useEffect(() => {
		const selectedOwner = ownersSearchList.find(o => {
			const code = watch("ownerDocument")?.split(" - ")[0]?.trim();
			return o.label === code || o.value.includes(code);
		});

		if (!selectedOwner) {
			setIsLegalEntitySelected(false);
			return;
		}

		const foundRawOwner = ownersSearchListRaw?.find(
			(r) => r.code === selectedOwner.label
		);

		if (foundRawOwner) {
			setIsLegalEntitySelected(!!foundRawOwner.isLegalEntity);
		} else {
			setIsLegalEntitySelected(false);
		}
	}, [watch("ownerDocument"), ownersSearchList]);

	const { mutateAsync: registerPatrimony } = useMutation({
		mutationFn: (body: RegisterPatrimonyBody & {
			registryRecordFile: File | null;
			appraisalFile?: File | null;
			accountingCertFile?: File | null;
			literalCopyFile?: File | null;
			polizaSeguroFile?: File | null;
		}) => {
			setLoader(true);
			return registerPatrimonyAssetManagement(body);
		},
		onSuccess: async (data) => {
			if (appraisalData && appraisalDocuments.length > 0) {
				appraisalData.companyCode = companyCode;
				try {
					await registerAppraisalAssetManagement({
					...appraisalData,
					assetRegistrationId: data.data.id,
					documents: appraisalDocuments,
					companyCode: companyCode
					});
				} catch (error) {
					console.error("Error al registrar tasación:", error);
				}
			}

			if (seguroData && seguroDocuments.length > 0) {
				try {
					await registerSeguroAssetManagement({
					...seguroData,
					assetRegistrarionId: data.data.id,
					documents: seguroDocuments,
					companyCode: companyCode
					});
				} catch (error) {
					console.error("Error al registrar el seguro:", error);
				}
			}

			toast.success("Se ha registrado el activo correctamente");
			reset();
			queryClient.invalidateQueries({
			queryKey: ["get-patrimonies-list-asset-management", { urlParams, bodyRequest }]
			});
			onClose?.();
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	const { mutateAsync: updatePatrimony } = useMutation({
		mutationFn: (body: RegisterPatrimonyBody & {
			registryRecordFile?: File | null;
			appraisalFile?: File | null;
			accountingCertFile?: File | null;
			literalCopyFile?: File | null;
			polizaSeguroFile?: File | null;
		}) => {
			setLoader(true);
			return updatePatrimonyAssetManagement(assetToEdit.id, body);
		},
		onSuccess: async (data) => {
			if (appraisalModified && appraisalData && appraisalDocuments.length > 0) {
				try {
					await registerAppraisalAssetManagement({
						...appraisalData,
						assetRegistrationId: assetToEdit.id,
						documents: appraisalDocuments,
						companyCode
					});
				} catch (error) {
					console.error("Error al actualizar tasación:", error);
				}
			}

			if (seguroModified && seguroData && seguroDocuments.length > 0) {
				try {
					await registerSeguroAssetManagement({
						...seguroData,
						assetRegistrarionId: assetToEdit.id,
						documents: seguroDocuments,
						companyCode,
					});
				} catch (error) {
					console.error("Error al actualizar seguro:", error);
				}
			}

				toast.success("Se ha actualizado el activo correctamente");
				queryClient.invalidateQueries({
					queryKey: ["get-patrimonies-list-asset-management", { urlParams, bodyRequest }]
				});
				queryClient.invalidateQueries({
					queryKey: ["asset-registration-show-update", assetToEdit.id, companyCode]
				});
			onClose?.();
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	const onSubmit = (data: AssetManagementSchemaType) => {
		
		const rawCode = String(watchAssetCode ?? "");
		const parsedCode = rawCode.split(" - ")[0];
		const isInMueble = INMUEBLE_ASSET_CODES.has(parsedCode);
		const isInTerreno = TERRENO_ASSET_CODES.has(parsedCode);

		data.companyCode = companyCode;
		data.userCode = userCode;
		const payload = formatPatrimonyAssetAdapter(data);

		payload.exchangeRate = appraisalData?.exchangeRate? Number(appraisalData.exchangeRate) : 0;
		if (isInMueble) {
			payload.verifyTasacion = true;	
		} else {
			payload.verifyTasacion = isTasacionEntityChecked;
		}

		if (isInTerreno ) {
			payload.verifyTasacion = true;
		}
		

		if (isEdit && assetToEdit) {
			if (!filesModified.registryRecord) payload.registryRecordFile = null;
			if (!filesModified.appraisal) payload.appraisalFile = null;
			if (!filesModified.accountingCert) payload.accountingCertFile = null;
			if (!filesModified.literalCopy) payload.literalCopyFile = null;
			if (!filesModified.polizaSeguro) payload.polizaSeguroFile = null;
			updatePatrimony(payload);
		} else {
			registerPatrimony(payload);
		}
	};

	const percentageOwnership = Number(watch("percentageOwnership")) || 0;
	const totalFromOwners = watchOwners.reduce((sum, o) => sum + Number(o.percentage || 0), 0);
	const availableOwnership = 100 - (percentageOwnership + totalFromOwners);

	const handleSetAppraisalData = useCallback((data: CreateAppraisalBody) => {
		setAppraisalModified(true);
		setValue('appraisalCheck', true, { shouldDirty: true, shouldValidate: true });
		trigger(['appraisalCheck', 'appraisalFile']);
	}, [setValue, trigger]);

	const handleSetAppraisalDocuments = useCallback((files: File[]) => {
		setAppraisalModified(true);
		setValue('appraisalFile', files?.[0] ?? null, { shouldDirty: true, shouldValidate: true });
		trigger(['appraisalCheck', 'appraisalFile']);
	}, [setValue, trigger]);

	const handleSetSeguroData = useCallback((data: CreateSeguroBody) => {
		setSeguroModified(true);
		setValue('polizaSeguroCheck', true, { shouldDirty: true, shouldValidate: true });
		trigger(['polizaSeguroCheck', 'polizaSeguroFile']);
	}, [setValue, trigger]);

	const handleSetSeguroDocuments = useCallback((files: File[]) => {
		setSeguroModified(true);
		setValue('polizaSeguroFile', files?.[0] ?? null, { shouldDirty: true, shouldValidate: true });
		trigger(['polizaSeguroCheck', 'polizaSeguroFile']);
	}, [setValue, trigger]);
	
	const [isVehicleAsset, setIsVehicleAsset] = useState(false);
	const [isMuebleAsset, setIsMuebleAsset] = useState(false);
	const [showOwnerModal, setShowOwnerModal] = useState(false);
	const [showTasacionModal, setShowTasacionModal] = useState(false);
	const [showSeguroModal, setShowSeguroModal] = useState(false);
	const [revaluationCurrencySymbol, setRevaluationCurrencySymbol] = useState<string>("");
	const [isRevaluationFromAppraisal, setIsRevaluationFromAppraisal] = useState(false);

	const { data: assetDetails, isFetching: isFetchingDetails } = useAssetRegistrationShowUpdate(
		assetToEdit?.id ?? 0,
		companyCode ?? 0
	);

	useEffect(() => {
	if (open && isFetchingDetails /* && !assetDetails*/) {
		setLoader(true);
	} else {
		setLoader(false);
	}
}, [open, isFetchingDetails/*, assetDetails*/]);

	useEffect(() => {
		const rawCode = String(watchAssetCode ?? "");
		const parsedCode = rawCode.split(" - ")[0];
		const isVehicle = VEHICLE_ASSET_CODES.has(parsedCode);
		const isMueble = MUEBLE_ASSET_CODES.has(parsedCode);

		setIsVehicleAsset(isVehicle);
		setIsMuebleAsset(isMueble);

		if (isVehicle || isMueble) {
			setValue("address", "");
			setValue("provincia", "");
			setValue("departamento", "");
			setValue("distrito", "");
			setValue("ownerUbigeo", "");
			setValue("assetPlaca", "");
		}
	}, [watchAssetCode]);

	const [originalValues, setOriginalValues] = useState({
		commercialValue: "",
		assetRevaluationValue: "",
		assetDepreciationValue: "",
	});

	useEffect(() => {
		if (appraisalData?.marketValue) {

			const rawCode = String(watchAssetCode ?? "");
			const parsedCode = rawCode.split(" - ")[0];
			const isInMueble = INMUEBLE_ASSET_CODES.has(parsedCode);
			const isTerreno = TERRENO_ASSET_CODES.has(parsedCode);
			const commercialValue = Number(watch("commercialValue") ?? 0);
			const marketValue = Number(appraisalData?.marketValue ?? 0);

			if (!isLegalEntityChecked) {

				setValue(
					"commercialValue",
					String(appraisalData.marketValue?.toFixed(2) ?? "0.00"),
					{ shouldValidate: true, shouldDirty: true }
				);

			} else {

				if (isInMueble) {
					setValue(
						"assetRevaluationValue",
						String(marketValue.toFixed(2)),
						{ shouldValidate: true, shouldDirty: true }
					);
				} else if (isTerreno) {
					setValue(
						"assetRevaluationValue",
						String(appraisalData.marketValue?.toFixed(2) ?? "0.00"),
						{ shouldValidate: true, shouldDirty: true }
					);

				} else {

					if (isTasacionEntityChecked) {

						setOriginalValues({
							commercialValue: String(watch("commercialValue") ?? ""),
							assetRevaluationValue: String(watch("assetRevaluationValue") ?? ""),
							assetDepreciationValue: String(watch("assetDepreciationValue") ?? ""),
						});

						setValue("commercialValue", String(marketValue.toFixed(2)), { shouldValidate: true, shouldDirty: true });
						setValue("assetRevaluationValue", "", { shouldValidate: true, shouldDirty: true });
						setValue("assetDepreciationValue", "", { shouldValidate: true, shouldDirty: true });

					} else {
						if (originalValues.commercialValue || originalValues.assetRevaluationValue || originalValues.assetDepreciationValue) {
							setValue("commercialValue", originalValues.commercialValue, { shouldValidate: true, shouldDirty: true });
							setValue("assetRevaluationValue", originalValues.assetRevaluationValue, { shouldValidate: true, shouldDirty: true });
							setValue("assetDepreciationValue", originalValues.assetDepreciationValue, { shouldValidate: true, shouldDirty: true });
						} else {
							const depreciation = Math.abs(marketValue - commercialValue).toFixed(2);
							setValue("assetRevaluationValue", String(marketValue.toFixed(2)), { shouldValidate: true, shouldDirty: true });
							setValue("assetDepreciationValue", depreciation, { shouldValidate: true, shouldDirty: true });
						}
					}

				}

			}

			setIsRevaluationFromAppraisal(true);

			if (appraisalData.exchangeRate && appraisalData.exchangeRate > 0) {
				setRevaluationCurrencySymbol("$");
			} else {
				setRevaluationCurrencySymbol("");
			}
		} else {
			setIsRevaluationFromAppraisal(false);
			setRevaluationCurrencySymbol("");
		}
	}, [appraisalData?.marketValue, appraisalData?.exchangeRate, isTasacionEntityChecked, watchAssetCode, setValue]);

	useEffect(() => {
		if (!assetDetails) return;
		
		const ubigeo = assetDetails.assetRegistration.ubigeo;
		if (!ubigeo) return;
		
		const distObj = ubigeoJson.find((u) => u.IDDIST === ubigeo);
		if (!distObj) return;
		
		const provs = [...new Set(ubigeoJson.filter(u => u.NOMBDEP === distObj.NOMBDEP).map(u => u.NOMBPROV))].sort();
		setProvincias(provs);
		
		const dists = [...new Set(ubigeoJson.filter(u => u.NOMBDEP === distObj.NOMBDEP && u.NOMBPROV === distObj.NOMBPROV).map(u => u.NOMBDIST))].sort();
		setDistritos(dists);
		
	}, [assetDetails]);

	const syncExistingAsset = useCallback(() => {
		if (!assetDetails) return;

		setValue("productCode", assetDetails.assetRegistration.registrationCode ?? "");
		setValue("subCode", assetDetails.assetRegistration.registrationSubCode ?? "");
		setValue("assetDetail", assetDetails.assetRegistration.detalle ?? "");
		setValue("assetDescription", assetDetails.assetRegistration.descripcion ?? "");
		setValue("address", assetDetails.assetRegistration.address ?? "");
		setValue("assetPlaca", assetDetails.assetRegistration.placa ?? "");
		setValue("transactionCode", assetDetails.transaction.transactionCode ?? "");

		const matchedOption = productList.find(
			(opt) =>
			opt.label.includes(assetDetails.patrimonialAsset.name) &&
			opt.value.startsWith(assetDetails.patrimonialAsset.code)
		);
		if (matchedOption) setValue("assetCode", matchedOption.value);

		if (assetDetails.assetRegistration.entryDate) {
			const parsedDate = dayjs(assetDetails.assetRegistration.entryDate, "YYYY-MM-DD").toDate().toString();
			setValue("fechaIngreso", parsedDate);
		} else setValue("fechaIngreso", null);

		const ubigeo = assetDetails.assetRegistration.ubigeo;
		if (ubigeo) {
			const ubigeoStr = String(ubigeo).trim().padStart(6, '0');
			
			const distObj = ubigeoJson.find((u) => u.IDDIST.trim() === ubigeoStr);
			
			if (distObj) {
				const provs = [...new Set(
					ubigeoJson
						.filter(u => u.NOMBDEP.trim() === distObj.NOMBDEP.trim())
						.map(u => u.NOMBPROV.trim())
				)].sort();
				setProvincias(provs);
				
				const dists = [...new Set(
					ubigeoJson
						.filter(u => 
							u.NOMBDEP.trim() === distObj.NOMBDEP.trim() && 
							u.NOMBPROV.trim() === distObj.NOMBPROV.trim()
						)
						.map(u => u.NOMBDIST.trim())
				)].sort();
				setDistritos(dists);
				
				setValue("departamento", distObj.NOMBDEP.trim());
				setValue("provincia", distObj.NOMBPROV.trim());
				setValue("distrito", distObj.NOMBDIST.trim());
				setValue("ownerUbigeo", distObj.IDDIST.trim());
			}
		}

		if (assetDetails.ownership && assetDetails.ownership?.length > 0) {
			const firstOwner = assetDetails.ownership[0];

			const ownerCode = firstOwner.client?.code ?? "";
			
			const foundRawOwner = ownersSearchListRaw?.find(r => r.code === ownerCode);
			
			if (foundRawOwner) {
				const isLegalEntity = foundRawOwner.typeDocument === "6" && foundRawOwner.code.startsWith("2");
				
				if (isLegalEntity) {
					setIsLegalEntityChecked(true);
				}
				
				setTimeout(() => {
					const matchedInList = ownersSearchList.find(opt => 
						opt.label.includes(foundRawOwner.fullName)
					);
					
					if (matchedInList) {
						setValue("ownerDocument", matchedInList.value);
					}
					
					setValue("percentageOwnership", String(firstOwner.ownershipPercentage ?? ""));
				}, 100);
			}
			
			const otherOwners = assetDetails.ownership.slice(1).map((o) => ({
				ownerCode: String(o.clientId),
				fullName: o.client?.fullName?.trim() ?? "",
				percentage: o.ownershipPercentage,
			}));

			setValue("owners", otherOwners);
		} else {
			setValue("ownerDocument", "");
			setValue("percentageOwnership", "");
			setValue("owners", []);
		}

		setValue("countryCode", assetDetails.assetRegistration.countryCode?.trim() ?? "PE");
		setValue("currencyType", assetDetails.currency.iso ?? "");
		// setValue("commercialValue", String(assetDetails.assetRegistration.valuationAmount ?? ""));
		setValue("commercialValue", String(assetDetails.assetRegistration.netValue ?? ""));
		setValue("assetDepreciationValue", String(assetDetails.assetRegistration.depreciatedValue ?? ""));
		// setValue("assetRevaluationValue", String(assetDetails.assetRegistration.netValue ?? ""));
		setValue("assetRevaluationValue", String(assetDetails.assetRegistration.valuationAmount ?? ""));

		const docs = assetDetails.assetRegistration;
		if (docs.partidaRegistral) {
			setValue("registryRecordCheck", true);
			setValue("registryRecordFile", new File([], "DocumentoInicial.pdf"));
		}
		if (docs.certificadoContable) {
			setValue("accountingCertCheck", true);
			setValue("accountingCertFile", new File([], "CertificadoContable.pdf"));
		}
		if (docs.copiaLiteral) {
			setValue("literalCopyCheck", true);
			setValue("literalCopyFile", new File([], "CopiaLiteral.pdf"));
		}

		if (docs.tasacion && assetDetails.appraisals?.length > 0) {
			const appraisal = assetDetails.appraisals[0];
			setValue("appraisalCheck", true);
			setAppraisalData({
				assetRegistrationId: assetDetails.assetRegistration.id,
				appraiserName: appraisal.appraiserName,
				appraisalDate: appraisal.appraisalDate,
				expirationDate: appraisal.expirationDate,
				marketValue: Number(appraisal.marketValue),
				auctionValue: appraisal.auctionValue,
				currency: appraisal.currency,
				exchangeRate: appraisal.exchangeRate,
				appraisalType: appraisal.appraisalType,
				registryCode: appraisal.registryCode,
				notaryName: appraisal.notaryName,
				companyCode: companyCode ?? Number(assetDetails.assetRegistration.codemp),
			});
			if (appraisal.files?.length > 0) {
				const fakeFiles = appraisal.files.map((f) => {
					const fileSize = f.fileSize || 0;
					const dummyContent = new Uint8Array(fileSize);
					
					return new File(
					[dummyContent], 
					f.fileName, 
					{ type: f.fileType || "application/pdf" }
					);
				});
				setAppraisalDocuments(fakeFiles);
			}
		}

		if (docs.insurancePolicy && assetDetails.insurancePolicies?.length > 0) {
			const insurancePolicie = assetDetails.insurancePolicies[0];
			setValue("polizaSeguroCheck", true);
			setSeguroData({
				assetRegistrarionId: assetDetails.assetRegistration.id,
				securityCompany: insurancePolicie.insuranceCompany,
				numberPoliza: String(insurancePolicie.policyNumber),
				startDate: dayjs(insurancePolicie.insuranceDate).toDate(),
    			endDate: dayjs(insurancePolicie.expirationDate).toDate(),
				companyCode: Number(assetDetails.assetRegistration.codemp ?? 0),
			});
			if (insurancePolicie.files?.length > 0) {
				const fakeFiles = insurancePolicie.files.map((f) => {
					const fileSize = f.fileSize || 0;
					const dummyContent = new Uint8Array(fileSize);
					return new File(
						[dummyContent],
						f.fileName,
						{ type: f.fileType || "application/pdf" }
					);
				});
				setSeguroDocuments(fakeFiles);
			}
		}

	}, [assetDetails, productList]);

	useEffect(() => {
		if (!open) {
			reset();
			setAppraisalModified(false);
			setSeguroModified(false);
			setFilesModified({
				registryRecord: false, appraisal: false,
				accountingCert: false, literalCopy: false, polizaSeguro: false,
			});
			setIsLegalEntityChecked(false);
			setAppraisalData(null);
			setAppraisalDocuments([]);
			setSeguroData(null);
			setSeguroDocuments([]);
			setProvincias([]);
			setDistritos([]);
		}
	}, [open, reset]);

	useEffect(() => {
		if (assetDetails && open) {
			syncExistingAsset();
		}
	}, [assetDetails, open, syncExistingAsset]);

	const handleAddOwner = (newOwner: { ownerCode: string; percentage: number }) => {
		const totalCurrent = ownersFields.reduce((sum, o) => sum + Number(o.percentage), 0);
		const proposedTotal = totalCurrent + Number(newOwner.percentage);
		
		if (proposedTotal > 100) {
			toast.error("El total de porcentajes no puede superar el 100%");
			return false;
		}
		
		const ownerData = ownersSearchListRaw?.find(o => String(o.id) === newOwner.ownerCode);
		
		appendOwner({
			ownerCode: newOwner.ownerCode,
			fullName: ownerData?.fullName || 'NO PRECISADO',
			documentNumber: ownerData?.code || ownerData?.numberDocument || '-',
			percentage: newOwner.percentage,
		});
		
		return true;
	};

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		isValid,
		watch,
		setValue,
		watchAssetCode,

		productList,
		currenciesList,
		countriesList,

		ownersFields,
		appendOwner,
		removeOwner,
		availableOwnership,
		watchOwners,
		ownersSearchList: filteredOwnersList,
		isFetchingSearchOwners,
		setSearchOwner,
		isLegalEntitySelected,
		isLegalEntityChecked,
		setIsLegalEntityChecked,

		departamentos,
		provincias,
		distritos,
		setSearchDepartamento,
		setSearchProvincia,
		setSearchDistrito,
		isFetchingSearchDepartamentos,
		isFetchingSearProvincias,
		isFetchingSearchDistritos,

		setAppraisalData,
		setAppraisalDocuments,
		setSeguroData,
		setSeguroDocuments,
		appraisalData,
		appraisalDocuments,
		seguroData,
		seguroDocuments,
		handleSetAppraisalData,
		handleSetAppraisalDocuments,
		revaluationCurrencySymbol,
		isRevaluationFromAppraisal,
		isTasacionEntityChecked,
		setIsTasacionEntityChecked,

		isVehicleAsset,
		isMuebleAsset,
		showOwnerModal,
		setShowOwnerModal,
		showTasacionModal,
		setShowTasacionModal,
		showSeguroModal,
		setShowSeguroModal,
		handleAddOwner,
		filteredOwnersList
	};
};