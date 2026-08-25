import { useRowSelect } from "@global/providers/RowSelectProvider";
import { useState } from "react";

export const useTableMainTransferencias = () => {
  const [openModalFilter, setOpenModalFilter] = useState(false);

  const { toggleSelectAllRows, selectRow } = useRowSelect();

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
