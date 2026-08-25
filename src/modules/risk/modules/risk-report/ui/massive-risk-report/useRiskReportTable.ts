import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useState } from "react";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useQuery } from "@tanstack/react-query";
import { riskReportList } from "../../services/risk-report.service";
import { formatRiskReportAdaptar } from "../../adapter/risk-report.adapter";
import { useRiskReportParams } from "../../store/useRiskReportParams";

export const useRiskReportTable = () => {
	const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

	const { handleSelectRow, selectRow, resetSelectRow, toggleSelectAllRows } = useRowSelect();
	const setLoader = useLoaderStore((state) => state.setLoader);
	const bodyRequest = useRiskReportParams((state) => state.bodyRequest);
	const urlParams = useRiskReportParams((state) => state.urlParams);
	const setUrlParams = useRiskReportParams((state) => state.setUrlParams);

	const { data: dataTable = [], isFetching: isFetchingDataTable } = useQuery({
		queryKey: ['risk-report-list', { bodyRequest, urlParams }],
		queryFn: async () => {
			const raw = await riskReportList({
				fecha: bodyRequest.date,
				orderColumn: urlParams.orderColumn,
				orderDirection: urlParams.orderDirection,
				pageNumber: urlParams.page,
				pageSize: urlParams.size,
			});

			const formatData = formatRiskReportAdaptar(raw.data);
			setTotalElements(formatData.totalRecords);
			setTotalPages(formatData.totalPages);

			return formatData.results;
		},
		refetchInterval: 30 * 1000,
	});

	const { parentRef, virtualizer } = useVirtualizedRows({
		items: dataTable,
		estimateSize: 200,
	});

	return {
		parentRef,
		virtualizer,
		dataTable,
		totalElements,
		totalPages,
		isFetchingDataTable,
		selectRow,
		handleSelectRow,
		resetSelectRow,
		...urlParams,
		toggleSelectAllRows,
		setUrlParams
	};
};
