import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { ExportPurchaseRequest } from "modules/accounting/interfaces/request/purcharse.request.interface";
import { useSelectStepAccounting } from "modules/accounting/providers/SelectStepAccountingProvider";
import { generateElectronicBookPurchase, generateNoDomiciliaryBookPurchase } from "modules/accounting/services/purchase.service";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { toast } from "react-toastify";
import { formatExportPurchaseReqAdapter } from "../adapter/purchase.adapter";

export const usePurchaseUpload = () => {
	const { selectedStep } = useSelectStepAccounting<ExportPurchaseRequest>();
	const setLoader = useLoaderStore((state) => state.setLoader);

	const { mutateAsync: generateLLEEPurchaseMutation, isPending: isPendingGenerateLLEEPurchase } = useMutation({
		mutationFn: (body: FormData) => {
			setLoader(true);
			return generateElectronicBookPurchase(body);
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
			toast.success('Libro electrónico de compras generado correctamente');
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		},
	});

	const { mutateAsync: generateLLEENoDomiciliary, isPending: isPendingGenerateLLEENoDomiciliary } = useMutation({
		mutationFn: (body: FormData) => {
			setLoader(true);
			return generateNoDomiciliaryBookPurchase(body);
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
			toast.success('Libro electrónico de compras NO DOMICILIADO generado correctamente');
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		},
	});

	const onGenerateLLEENoDomiciliary = async (file: File) => {
		console.log(selectedStep)
		const data = formatExportPurchaseReqAdapter(selectedStep, file);
		const body = new FormData();
		body.append('file', file);
		body.append('data', new Blob([JSON.stringify(data)], {
			type: "application/json",
		}));

		await generateLLEENoDomiciliary(body);
	};

	const onGenerateLLEEPurchase = async (file: File) => {
		const data = formatExportPurchaseReqAdapter(selectedStep, file);
		const body = new FormData();
		body.append('file', file);
		body.append('data', new Blob([JSON.stringify(data)], {
			type: "application/json",
		}));

		await generateLLEEPurchaseMutation(body);
	};

	return {
		onGenerateLLEEPurchase,
		onGenerateLLEENoDomiciliary,
		isDisabled: isPendingGenerateLLEEPurchase || isPendingGenerateLLEENoDomiciliary || !selectedStep
	};
};
