import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { queryClient } from "@global/providers";
import { IBodyDeleteLetterDocumentRequest } from "../../interfaces/request/body-letters.request.interface";
import { SelectedCodes } from "modules/values/interfaces/response/custody-letter.interface";
import { DownloadFile, useDownloadFile } from "modules/values/modules/custody/hooks/useDownloadFile";
import { deleteLetterDocument } from "modules/values/services/letter.service";
import { getInvoiceList } from "../../services/invoice.service";
import { formatAdapterBodyInvoiceList } from "../../adapter/format-body.invoice-list.adapter";

const initialFile = {
	name: "",
	url: ""
};

export const useDocumentViewer = (codes: SelectedCodes) => {
	const [isViewDocument, setIsViewDocument] = useState(false);
	const [selectedLetter, setSelectedLetter] = useState<DownloadFile>(initialFile);
	const [selectedFile, setSeletedFile] = useState("");

	const downloadFile = useDownloadFile(selectedLetter);

	const invoicesListQuery = useQuery({
		queryKey: ['get-invoices-query'],
		queryFn: async () => {
			const { data } = await getInvoiceList({
				codCarta: codes.letterCode,
				codEmpresa: codes.companyCode
			});

			return formatAdapterBodyInvoiceList(data);
		},
	});

	const deleteLetterMutation = useMutation({
		mutationKey: ["delete-letter-document"],
		mutationFn: (body: IBodyDeleteLetterDocumentRequest) => {
			return deleteLetterDocument(body);
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["get-invoices-query"] });
		}
	});

	const handleDeleteLetter = (docLetterCode: string) => {
		deleteLetterMutation.mutateAsync({
			codCartaDoc: docLetterCode,
			codEmpresa: codes.companyCode
		});
	};

	const handleChangeSelectedLetter = ({ name, url }: DownloadFile) => {
		setSelectedLetter((prev) => (
			prev.url === url
				? initialFile
				: { name, url }
		));
	};

	const handleOpenViewDocument = (url: string) => {
		setSeletedFile(url);
		setIsViewDocument(true);
	};

	const handleCloseViewDocument = () => {
		setSeletedFile(null);
		setIsViewDocument(false);
	};

	return {
		invoicesListQuery,
		handleOpenViewDocument,
		handleCloseViewDocument,
		isViewDocument,
		handleDeleteLetter,
		selectedLetter,
		handleChangeSelectedLetter,
		isPendingDelete: deleteLetterMutation.isPending,
		downloadFile,
		selectedFile
	};
};
