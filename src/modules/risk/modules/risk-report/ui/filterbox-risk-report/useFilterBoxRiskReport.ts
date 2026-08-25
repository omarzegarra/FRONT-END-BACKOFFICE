import { useForm } from "react-hook-form";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { riskReportSchema, RiskReportSchema } from "../../schemas/risk-report.schema";
import { useRiskReportParams } from "../../store/useRiskReportParams";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { downloadRiskReportPDFMassive } from "../../services/risk-report.service";
import { RiskReportItemFormat } from "../../interfaces/risk-report.interface";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { toast } from "react-toastify";
import { useModal } from "@global/hooks/useModal";

export const useFilterBoxRiskReport = () => {
	const { control, handleSubmit, formState: { isValid }, watch } = useForm<RiskReportSchema>({
		defaultValues: {
			date: new Date().toISOString().split('T')[0]
		},
		resolver: yupResolver(riskReportSchema)
	});

	const setBodyRequest = useRiskReportParams((state) => state.setBodyRequest);
	const resetUrlParams = useRiskReportParams((state) => state.resetUrlParams);
	const modalMethods = useModal()

	const watchDate = watch("date");
	const setLoader = useLoaderStore((state) => state.setLoader);
	const { selectRow, resetSelectRow } = useRowSelect<RiskReportItemFormat>();

	const { mutateAsync: onDownloadRiskReport } = useMutation({
		mutationKey: ["download-risk-report-pdf-massive"],
		mutationFn: async () => {
			setLoader(true);
			return await downloadRiskReportPDFMassive({
				fecha: watchDate,
				clientes: selectRow.map((row) => row.crId)
			});
		},
		onSuccess: (data) => {
			downloadFile(data, `reporte-masivo.zip`);
			toast.success("Reporte descargado exitosamente");
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	const onSubmit = (data: RiskReportSchema) => {
		setBodyRequest(data);
		resetUrlParams();
		resetSelectRow();
	};

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		isValid,
		selectRow,
		watchDate,
		onDownloadRiskReport,
		modalMethods
	};
};
