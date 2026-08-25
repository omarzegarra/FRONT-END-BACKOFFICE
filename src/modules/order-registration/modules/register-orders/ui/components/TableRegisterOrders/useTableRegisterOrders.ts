import { useGetListOrdersTotal } from "../../../hooks/useGetListOrdersTotal";

export const useTableRegisterOrders = () => {

	const { dataTable, isFetchingDataTable, setUrlParams, totalElements, totalPages, urlParams } = useGetListOrdersTotal();

	return {
		isFetchingDataTable,
		dataTable,
		setUrlParams,
		totalElements,
		totalPages,
		urlParams
	};
};
