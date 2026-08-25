import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useMutation, useQuery } from "@tanstack/react-query";
import { downloadIndividualReport, massiveReportList, processMassivePDF } from "../../services/massive-report.service";
import { useMassiveReportParams } from "../../store/useMassiveReportParams";
import { formatMassiveReportAdaptar } from "../../adapter/massive-report.adapter";
import { useState } from "react";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";

export const useMassiveReportTable = () => {
	const bodyRequest = useMassiveReportParams((state) => state.bodyRequest);
	const urlParams = useMassiveReportParams((state) => state.urlParams);
	const setUrlParams = useMassiveReportParams((state) => state.setUrlParams);

	const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

	const { handleSelectRow, selectRow, resetSelectRow } = useRowSelect();

	const setLoader = useLoaderStore((state) => state.setLoader);

	const { data: dataTable = [], isFetching: isFetchingDataTable } = useQuery({
		queryKey: ['massiveReportData', { bodyRequest, urlParams }],
		queryFn: async () => {
			const raw = await massiveReportList({
				fecha: bodyRequest.date,
				pageSize: urlParams.size,
				pageNumber: urlParams.page
			});

			const formatData = formatMassiveReportAdaptar(raw.data);
			setTotalElements(formatData.totalRecords);
			setTotalPages(formatData.totalPages);

			return formatData.results;
		},
		refetchInterval: 30 * 1000,
	});

	const { mutateAsync: onDownloadIndividualReport } = useMutation({
		mutationKey: ['download-individual-report'],
		mutationFn: async (id: number) => {
			setLoader(true);
			return await downloadIndividualReport(id);
		},
		onSuccess: (data) => {
			downloadFile(data, `reporte.xlsx`);
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	const { parentRef, virtualizer } = useVirtualizedRows({
		items: dataTable,
		estimateSize: 50,
		overscan: 5,
	});

	return {
		parentRef,
		virtualizer,
		dataTable,
		totalElements,
		totalPages,
		setUrlParams,
		...urlParams,
		isFetchingDataTable,
		selectRow,
		handleSelectRow,
		resetSelectRow,
		onDownloadIndividualReport
	};
};
