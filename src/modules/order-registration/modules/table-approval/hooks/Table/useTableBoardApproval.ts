import { useGetOrderApproval } from "modules/order-registration/hooks/useGetOrderApproval";
import { useBoardApprovalProv } from "../../provider/BoardApprovalProvider";
import { useTableApprovalParams } from "../../store/useTableApprovalParams";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";

export const useTableBoardApproval = () => {
  const setUrlParams = useTableApprovalParams((state) => state.setUrlParams);

  const { selectAllItem, items, selectItem, openModalBoardApproval, clearSelectsItems } = useBoardApprovalProv();

  const urlParams = useTableApprovalParams((state) => state.urlParams);
  const bodyRequest = useTableApprovalParams((state) => state.bodyRequest);

  const { orderApprovalList, totalElements, isFetchingOrderApproval, totalPage } = useGetOrderApproval({
    bodyRequest,
    urlParams
  });

  const { parentRef, virtualizer } = useVirtualizedRows({
    items: orderApprovalList,
    estimateSize: 200,
  });

  return {
    selectAllItem,
    items,
    selectItem,
    openModalBoardApproval,
    dataTable: orderApprovalList,
    totalElements,
    isFetchingOrderApproval,
    totalPage,
    setUrlParams,
    urlParams,
    parentRef,
    virtualizer,
    clearSelectsItems
  };
};
