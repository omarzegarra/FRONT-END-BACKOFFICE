import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { getFideicomisos, getFideicomisosByCodemp } from "../../services/accounting-fideicomiso.service";
import { useState } from "react";
import { useAccountingFideicomisoParamsStore } from "../../store/useAccountingFideicomisoParams";
import { useQuery } from '@tanstack/react-query';
import { useModal } from "@global/hooks/useModal";

export const useAccountingFideicomisoTable = () => {

	const modalDetails = useModal();
	const urlParams = useAccountingFideicomisoParamsStore((state) => state.urlParams);
	const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);
	const bodyRequest = useAccountingFideicomisoParamsStore((state) => state.bodyRequest);
	const setUrlParams = useAccountingFideicomisoParamsStore((state) => state.setUrlParams);

	const modalMethodsDetails = useModal();
	const [currentItem, setCurrentItem] = useState<any>(null);

	const fetchAllFideicomisos = async (page: number, size: number) => {
		const raw = await getFideicomisos({ page, size });
		return raw;
	};

	const fetchFideicomisosByCompany = async (page: number, size: number, codemp: string) => {
		const raw = await getFideicomisosByCodemp({ page, size }, codemp);
		return raw;
	};

	const { data: dataTable = [], isFetching: isFetchingDataTable } = useQuery({
		queryKey: [
			bodyRequest.company === "0" ? "get-fideicomisos" : "get-fideicomisos-by-company",
			{ urlParams, bodyRequest }
		],
		queryFn: async () => {

			let raw;
			if (bodyRequest.company === "0") {
				raw = await fetchAllFideicomisos(urlParams.page, urlParams.size);
			} else {
				raw = await fetchFideicomisosByCompany(urlParams.page, urlParams.size, bodyRequest.company);
			}
			setTotalElements(raw.totalElements ?? 0);
			setTotalPages(raw.totalPages ?? 0);
			return raw.content ?? [];
		},
		initialData: []
	});

	const { parentRef, virtualizer } = useVirtualizedRows({
		items: dataTable,
		estimateSize: 200,
	});

	const handleCloseMethodDetails = () => {
		modalMethodsDetails.closeModal();
	};

	const handleOpenModalDetails = (data: any) => {
		modalDetails.openModal();
		setCurrentItem(data);
	};

	const handleCloseModalDetails = () => {
		modalDetails.closeModal();
		setCurrentItem(null);
	};
	return {
		parentRef,
		virtualizer,
		dataTable,
		isFetchingDataTable,
		setUrlParams,
		totalElements,
		totalPages,
		...urlParams,
		modalDetails: {
			...modalDetails,
			openModal: handleOpenModalDetails,
			closeModal: handleCloseModalDetails,
		},
		currentItem
	};

};
