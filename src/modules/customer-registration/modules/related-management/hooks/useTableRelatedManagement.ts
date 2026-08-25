import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetRelations } from "./useGetRelations";

export const useTableRelatedManagement = () => {
  const {
    isFetchingRelatedList,
    isLoadingRelatedList,
    relatedList,
    setUrlPage,
    totalPages,
    totalElement,
    page,
    size,
  } = useGetRelations();

  const { parentRef, virtualizer } = useVirtualizedRows({
    items: relatedList,
    estimateSize: 200,
  });

  return {
    parentRef,
    virtualizer,
    dataTable: relatedList,
    isFetchingRelatedList,
    isLoadingRelatedList,
    setUrlPage,
    totalPages,
    totalElement,
    page,
    size
  };
};
