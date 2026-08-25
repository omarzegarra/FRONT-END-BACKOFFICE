import { useModal } from "@global/hooks/useModal"
import { useRowSelection } from "@global/providers/RowSelectionProvider";

export const useTableOperations = () => {

  const openModalFilter = useModal();
  const { toggleSelectAllRows,selectRow } = useRowSelection();

  return {
    openModalFilter,
    toggleSelectAllRows,
    selectRow
  }
}
