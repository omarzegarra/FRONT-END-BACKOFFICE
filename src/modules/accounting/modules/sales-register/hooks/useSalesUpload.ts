import { useMutation } from "@tanstack/react-query";
import { ExportSalesRequest } from "modules/accounting/interfaces/request/sales.request.interface";
import { useSelectStepAccounting } from "modules/accounting/providers/SelectStepAccountingProvider";
import { generateElectronicBookSales } from "modules/accounting/services/sales.service";
import { toast } from "react-toastify";
import { formatExportSalesSendAdapter } from "../adapter/sales.adapter";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { useLoaderStore } from "@global/store/loader/useLoader";

export const useSalesUpload = () => {
	const { selectedStep } = useSelectStepAccounting<ExportSalesRequest>();
	const setLoader = useLoaderStore((state) => state.setLoader);

	const { mutateAsync: generateLLEESalesMutation, isPending: isPendingGenerateLLEESales } = useMutation({
		mutationFn: (body: FormData) => {
			setLoader(true);
			return generateElectronicBookSales(body);
		},
		onSuccess: (data) => {
			const disposition = data.headers["content-disposition"];
      let filename = "formulario-1666";

      if (disposition) {
        const match = disposition.match(/filename="?([^"]+)"?/);
        if (match?.[1]) {
          filename = match[1];
        }
      }
      downloadFile(data.data, filename);
			toast.success('Libro electrónico de ventas generado correctamente');
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		},
	});

	const onGenerateLLEESales = async (file: File) => {
		const data = formatExportSalesSendAdapter(selectedStep, file);

		const body = new FormData();
		body.append('file', file);
		body.append('data', new Blob([JSON.stringify(data)], {
			type: "application/json",
		}));

		await generateLLEESalesMutation(body);
	};

	return {
		onGenerateLLEESales,
		isDisabled: isPendingGenerateLLEESales || !selectedStep
	};
};
