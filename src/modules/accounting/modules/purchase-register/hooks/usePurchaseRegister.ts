import { PURCHASE_REGISTER_FIELDS } from "modules/accounting/const/fields.const";
import { OPTIONS_PERIODICITY } from "modules/accounting/const/select-values.const";
import { useCompanyPermission } from "modules/values/hooks/useCompanyPermission";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { purchaseSchema, PurchaseSchema } from "../schema/purchase.schema";
import { useMutation } from "@tanstack/react-query";
import { exportPurchase, generateReportSirePurchase, generateReportSirePurchaseComplement } from "modules/accounting/services/purchase.service";
import { formatExportPurchaseAdapter } from "../adapter/purchase.adapter";
import { useSelectStepAccounting } from "modules/accounting/providers/SelectStepAccountingProvider";
import { toast } from "react-toastify";
import { yupResolver } from "@hookform/resolvers/yup";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { ExportPurchaseRequest, ExportReportSirePurchase } from "modules/accounting/interfaces/request/purcharse.request.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { ActionTypeEnum } from "modules/accounting/const/enums";

interface UsePurchaseRegisterProps {
	onOpenFacturasSire: (params: ExportReportSirePurchase) => Promise<void>;
	onFilterChange?: () => void;
}

export const usePurchaseRegister = ({ onOpenFacturasSire, onFilterChange }: UsePurchaseRegisterProps) => {
	const { control, handleSubmit, formState: { isValid }, reset, watch, getValues, trigger, setValue } = useForm<PurchaseSchema>({
		mode: 'all',
		defaultValues: {
			company: [],
			periodicity: '',
			year: null,
			month: null,
		},
		resolver: yupResolver(purchaseSchema)
	});

	const periodicity = watch('periodicity');
	const year = watch('year');
	const month = watch('month');
	const selectedCompaniesWatch = watch('company');

	useEffect(() => {
		setValue('month', null);
		trigger('month');
	}, [year, setValue, trigger]);

	const onFilterChangeRef = useRef(onFilterChange);
	onFilterChangeRef.current = onFilterChange;
	const isFirstRender = useRef(true);
	useEffect(() => {
		if (isFirstRender.current) {
			isFirstRender.current = false;
			return;
		}
		onFilterChangeRef.current?.();
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [year, month, selectedCompaniesWatch]);

	const peruNow = useMemo(() => {
		const parts = new Intl.DateTimeFormat("en-US", {
			timeZone: "America/Lima",
			year: "numeric",
			month: "numeric",
			day: "numeric",
		}).formatToParts(new Date());
		return {
			year: Number(parts.find((p) => p.type === "year")?.value ?? 0),
			month: Number(parts.find((p) => p.type === "month")?.value ?? 0),
			day: Number(parts.find((p) => p.type === "day")?.value ?? 0),
		};
	}, []);

	const yearMaxDate = useMemo(() => `${peruNow.year}-12-31`, [peruNow]);

	const monthMinDate = useMemo(
		() => (year ? `${year}-01-01` : undefined),
		[year],
	);

	const monthMaxDate = useMemo(() => {
		if (!year) return undefined;
		return Number(year) >= peruNow.year
			? new Date()
			: `${year}-12-31`;
	}, [year, peruNow]);

	const { handleSelectStep } = useSelectStepAccounting<ExportPurchaseRequest>();
	const { dataCompanyPermission } = useCompanyPermission("values");
	const setLoader = useLoaderStore((state) => state.setLoader);

	const selectedCompanies: string[] = watch('company') ?? [];

	const handleError = (error: any) => {
		if (error?.codigoError) {
			toast.warning(error.message);
		} else {
			toast.error(error.message);
		}
	};

	const { mutateAsync: exportPurchaseMutation, isPending: isPendingExportPurchase } = useMutation({
		mutationFn: (data: ExportPurchaseRequest) => {
			setLoader(true);
			return exportPurchase(data);
		},
		onSuccess: (data) => {
			downloadFile(data, 'compras.zip');
			toast.success('Compras exportadas correctamente');
			reset();
		},
		onError: handleError,
		onSettled: () => {
			setLoader(false);
		}
	});

	const { mutateAsync: generateReportSire, isPending: isPendingGenerateReportSire } = useMutation({
		mutationFn: (body: ExportReportSirePurchase) => {
			setLoader(true);
			return generateReportSirePurchase(body);
		},
		onSuccess: (data) => {
			downloadFile(data, 'compras_sire.zip');
			toast.success('Reporte SIRE generado correctamente');
			reset();
		},
		onError: handleError,
		onSettled: () => {
			setLoader(false);
		}
	});

	const { mutateAsync: generateReportSireComplementMutation, isPending: isPendingGenerateReportSireComplement } = useMutation({
		mutationFn: (body: ExportReportSirePurchase) => {
			setLoader(true);
			return generateReportSirePurchaseComplement(body);
		},
		onSuccess: (data) => {
			downloadFile(data, 'compras_sire_complemento.zip');
			toast.success('Reporte SIRE generado correctamente');
			reset();
		},
		onError: handleError,
		onSettled: () => {
			setLoader(false);
		},
	});

	const onSubmit = async (data: PurchaseSchema, actionType: ActionTypeEnum) => {
		const body = formatExportPurchaseAdapter(data);

		if (actionType === ActionTypeEnum.GENERATE_REPORT_SIRE) {
			delete body.periodicidad;
			await generateReportSire(body);
			return;
		}

		handleSelectStep(body);
		await exportPurchaseMutation(body);
	};

	const [isRcePropuestaBlocked, setIsRcePropuestaBlocked] = useState(false);
	const rcePropuestaTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	const handleOpenFacturasSire = async () => {
		if (isRcePropuestaBlocked) return;
		setIsRcePropuestaBlocked(true);
		if (rcePropuestaTimerRef.current) clearTimeout(rcePropuestaTimerRef.current);
		rcePropuestaTimerRef.current = setTimeout(() => setIsRcePropuestaBlocked(false), 3_000);
		const values = getValues();
		const formatBody = formatExportPurchaseAdapter(values);
		delete formatBody.periodicidad;
		await onOpenFacturasSire(formatBody);
	};

	const handleGenerateReportSireComplement = async () => {
		const values = getValues();
		const formatBody = formatExportPurchaseAdapter(values);
		delete formatBody.periodicidad;
		await generateReportSireComplementMutation(formatBody);
	};

	return {
		control,
		handleSubmit,
		onSubmit,
		isDisabled: !isValid || isPendingExportPurchase || isPendingGenerateReportSire || isPendingGenerateReportSireComplement,
		fields: PURCHASE_REGISTER_FIELDS,
		periocityData: OPTIONS_PERIODICITY,
		dataCompanyPermission,
		periodicity,
		selectedCompanies,
		handleOpenFacturasSire,
		isRcePropuestaBlocked,
		handleGenerateReportSireComplement,
		yearMaxDate,
		monthMinDate,
		monthMaxDate,
	};
};
