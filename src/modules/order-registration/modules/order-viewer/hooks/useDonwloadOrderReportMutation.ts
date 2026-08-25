import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { IBodyDownloadOrderReport } from "../interfaces/download-order-report.interface";
import { toast } from "react-toastify";
import { downloadOrderReport } from "../services/order-viewer.service";
import { downloadFile } from "@global/utils/donwloadFile.util";

export const useDonwloadOrderReportMutation = () => {
	const setLoader = useLoaderStore((state) => state.setLoader);

	const { mutateAsync: onDownloadOrderReport, isPending: isDownloadingOrderReport } = useMutation({
		mutationFn: (body: IBodyDownloadOrderReport) => {
			setLoader(true);
			return downloadOrderReport(body);
		},
		onSuccess: (data) => {
			downloadFile(data, "ordenes_visor.xlsx");
			toast.success("Reporte generado exitosamente");
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	return {
		onDownloadOrderReport,
		isDownloadingOrderReport,
	};
};
