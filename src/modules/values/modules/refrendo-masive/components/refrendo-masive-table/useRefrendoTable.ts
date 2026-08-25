import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useRefrendoMasiveProvider } from "../../provider/RefrendoMasiveProvider";
import { useGetOrdersListRefrendo } from "../../hooks/useGetOrdersListRefrendo";

export const useRefrendoTable = () => {

	const { ordersList, isFetchingOrders, setUrlParams, totalElements, totalPages, urlParams } = useGetOrdersListRefrendo();

	const { parentRef, virtualizer } = useVirtualizedRows({
		items: ordersList,
		estimateSize: 50,
		overscan: 5,
	});

	const { modalDigitalOrder, onSelectRefrendo, resetRefrendos, togleSelectAllRefrendo, refrendo, modalPreviewFile, previewFile } = useRefrendoMasiveProvider();

	return {
		parentRef,
		virtualizer,
		dataTable: ordersList,
		modalDigitalOrder,
		onSelectRefrendo,
		isFetchingOrders,
		setUrlParams,
		totalElements,
		totalPages,
		urlParams,
		resetRefrendos,
		togleSelectAllRefrendo,
		refrendo,
		modalPreviewFile,
		previewFile
	};
};
