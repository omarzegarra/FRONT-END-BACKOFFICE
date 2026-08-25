import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { IBookRequest } from "modules/accounting/interfaces/request/book.request.interface";
import { useSelectStepAccounting } from "modules/accounting/providers/SelectStepAccountingProvider";
import { generateGeneralLedger } from "modules/accounting/services/books.service";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { toast } from "react-toastify";
import { formatLedgerAdapter } from "../adapter/ledger.adapter";

export const useGeneralLedgerUpload = () => {
	const { selectedStep } = useSelectStepAccounting<IBookRequest>();
	const setLoader = useLoaderStore((state) => state.setLoader);

	const {
		mutateAsync: generateGeneralLedgerMutation,
		isPending: isPendingGenerateGeneralLedger,
	} = useMutation({
		mutationFn: (body: FormData) => {
			setLoader(true);
			return generateGeneralLedger(body);
		},
		onSuccess: (data) => {
			const disposition = data.headers["content-disposition"];
      let filename = "libro-mayor.txt";

      if (disposition) {
        const match = disposition.match(/filename="?([^"]+)"?/);
        if (match?.[1]) {
          filename = match[1];
        }
      }
      downloadFile(data.data, filename);
			toast.success('Libro Mayor generado correctamente');
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		},
	});

	const onGenerateGeneralLedger = async (file: File) => {
		const data = formatLedgerAdapter(selectedStep, file, "");
		const body = new FormData();
		body.append('file', file);
		body.append(
			'data',
			new Blob([JSON.stringify(data)], {
				type: 'application/json',
			}),
		);

		await generateGeneralLedgerMutation(body);
	};

	return {
		onGenerateGeneralLedger,
		isDisabled: isPendingGenerateGeneralLedger || !selectedStep,
	};
};
