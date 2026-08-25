import { SALES_REGISTER_FIELDS } from "modules/accounting/const/fields.const";
import { SALES_OPTIONS } from "modules/accounting/const/select-values.const";
import { useCompanyPermission } from "modules/values/hooks/useCompanyPermission";
import { useForm } from "react-hook-form";
import { salesSchema, SalesSchema } from "../schemas/sales.schema";
import { ExportSalesRequest, GenerateReportSIRERequest } from "modules/accounting/interfaces/request/sales.request.interface";
import { useSelectStepAccounting } from "modules/accounting/providers/SelectStepAccountingProvider";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { exportSales, generateReportSireSales } from "modules/accounting/services/sales.service";
import { formatExportSalesAdapter } from "../adapter/sales.adapter";
import { yupResolver } from "@hookform/resolvers/yup";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { ActionTypeEnum, CompareTypeEnum } from "modules/accounting/const/enums";
import { useGenerateCompareSIRE } from "modules/accounting/hooks/useGenerateCompareSIRE";

export const useSalesRegister = () => {
	const { control, handleSubmit, formState: { isValid }, reset, watch, getValues } = useForm<SalesSchema>({
		mode: 'all',
		defaultValues: {
			salesType: '',
			company: [],
			year: null,
			month: null,
		},
		resolver: yupResolver(salesSchema)
	});

	const { handleSelectStep } = useSelectStepAccounting<ExportSalesRequest>();
	const { dataCompanyPermission } = useCompanyPermission("accounting");
	const setLoader = useLoaderStore((state) => state.setLoader);

	const salesTypeWatch = watch('salesType');

	const { mutateAsync: onGenerateCompareSalesSIRE, isPending: isPendingGenerateCompareSalesSIRE } = useGenerateCompareSIRE(reset);

	const { mutateAsync: exportSalesMutation, isPending: isPendingExportSales } = useMutation({
		mutationFn: (data: ExportSalesRequest) => {
			setLoader(true);
			return exportSales(data);
		},
		onSuccess: (data) => {
			downloadFile(data, 'ventas.zip');
			toast.success('Ventas exportadas correctamente');
			reset();
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	const { mutateAsync: generateReportSireMutation, isPending: isPendingGenerateReportSire } = useMutation({
		mutationFn: (data: GenerateReportSIRERequest) => {
			setLoader(true);
			return generateReportSireSales(data);
		},
		onSuccess: (data) => {
			downloadFile(data, 'ventas_sire.zip');
			toast.success('Reporte SIRE generado correctamente');
			reset();
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	const onSubmit = async (data: SalesSchema, actionType: ActionTypeEnum) => {
		const body = formatExportSalesAdapter(data);

		if (actionType === ActionTypeEnum.GENERATE_REPORT_SIRE) {
			delete body.tipoVenta;
			await generateReportSireMutation(body);
			return;
		}

		handleSelectStep(body);
		await exportSalesMutation(body);
	};

	const handleCompareSalesSIRE = () => {
		const values = getValues();
		const formatBody = formatExportSalesAdapter(values);
		onGenerateCompareSalesSIRE({
			...formatBody,
			tipo: CompareTypeEnum.SALES
		});
	};

	return {
		control,
		handleSubmit,
		onSubmit,
		isDisabled: !isValid || isPendingExportSales || isPendingGenerateReportSire || isPendingGenerateCompareSalesSIRE,
		fields: SALES_REGISTER_FIELDS,
		salesTypeData: SALES_OPTIONS,
		dataCompanyPermission,
		salesTypeWatch,
		handleCompareSalesSIRE,
	};
};
