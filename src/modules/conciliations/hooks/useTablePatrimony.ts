import { useState } from "react";
import { usePatrimonyDataParams } from "../store/usePatrimonyDataParams";
import { useGetPatrimoniesWithAccountQuery } from "./useGetPatrimoniesWithAccountQuery";
import { useRowSelect } from "@global/providers/RowSelectProvider";

export const useTablePatrimony = () => {
	const [expandedRow, setExpandedRow] = useState<string | null>(null);

	const handleCollapse = (codigo: string) => {
		setExpandedRow(expandedRow === codigo ? null : codigo);
	};
	const bodyRequest = usePatrimonyDataParams((state) => state.bodyRequest);
	const urlParams = usePatrimonyDataParams((state) => state.urlParams);
	const setUrlParams = usePatrimonyDataParams((state) => state.setUrlParams);

	const { data: dataTablePatrimony = [], isFetching: isFetchingPatrimony, totalElements, totalPages } = useGetPatrimoniesWithAccountQuery(bodyRequest, urlParams);

	const { resetSelectRow } = useRowSelect();

	return {
		dataTablePatrimony,
		isFetchingPatrimony,
		totalElements,
		totalPages,
		setUrlParams,
		handleCollapse,
		expandedRow,
		resetSelectRow,
		...urlParams,
	};
};
