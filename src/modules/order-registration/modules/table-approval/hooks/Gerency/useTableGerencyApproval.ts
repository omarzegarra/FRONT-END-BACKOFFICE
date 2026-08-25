import { useGetOrderApproval } from "modules/order-registration/hooks/useGetOrderApproval";
import { useBoardApprovalProv } from "../../provider/BoardApprovalProvider";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGerencyApprovalParams } from "../../store/useGerencyApprovalParams";

export const useTableGerencyApproval = () => {
  const setUrlParams = useGerencyApprovalParams((state) => state.setUrlParams);

  const { selectAllItem, items, selectItem, openModalBoardApproval } = useBoardApprovalProv();

  const urlParams = useGerencyApprovalParams((state) => state.urlParams);
  const bodyRequest = useGerencyApprovalParams((state) => state.bodyRequest);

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
    virtualizer
  };
};
