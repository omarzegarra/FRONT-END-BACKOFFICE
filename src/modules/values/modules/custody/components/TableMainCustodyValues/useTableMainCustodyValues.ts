import { useRowSelection } from "@global/providers/RowSelectionProvider";
import { useState } from "react";

export const useTableMainCustodyValues = () => {
  const [openModalFilter, setOpenModalFilter] = useState(false);

  const { toggleSelectAllRows, selectRow } = useRowSelection();

  const handleCloseModalFilter = () => {
    setOpenModalFilter(false);
  };

  const handleOpenModalFilter = () => {
    setOpenModalFilter(true);
  };

  return {
    openModalFilter,
    handleCloseModalFilter,
    handleOpenModalFilter,
    toggleSelectAllRows,
    selectRow
  };
};
