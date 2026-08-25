import { useMemo, useState } from "react";
import { useExpensePanelStore } from "modules/monthly-payments/store/useExpensePanelStore";
import { IExpensePanelRow } from "modules/monthly-payments/interface/monthly-payments-ui.interface";

export const useExpensePanelTable = () => {
  const rows = useExpensePanelStore((s) => s.rows);
  const page = useExpensePanelStore((s) => s.page);
  const size = useExpensePanelStore((s) => s.size);
  const setPage = useExpensePanelStore((s) => s.setPage);
  const setSize = useExpensePanelStore((s) => s.setSize);
  const clearRows = useExpensePanelStore((s) => s.clearRows);

  // Modal de observaciones
  const [obsRow, setObsRow] = useState<IExpensePanelRow | null>(null);
  const openObservations = (row: IExpensePanelRow) => setObsRow(row);
  const closeObservations = () => setObsRow(null);

  const totalRecords = rows.length;

  // Paginación local. size === -1 => "Todos".
  const totalPages = useMemo(() => {
    if (size === -1) return 1;
    return Math.max(1, Math.ceil(totalRecords / size));
  }, [totalRecords, size]);

  const pagedRows = useMemo(() => {
    if (size === -1) return rows;
    const start = (page - 1) * size;
    return rows.slice(start, start + size);
  }, [rows, page, size]);

  const changeSize = (value: string) => setSize(Number(value));

  const rangeInfo = useMemo(() => {
    if (totalRecords === 0) return { from: 0, to: 0 };
    if (size === -1) return { from: 1, to: totalRecords };
    const from = (page - 1) * size + 1;
    const to = Math.min(page * size, totalRecords);
    return { from, to };
  }, [page, size, totalRecords]);

  return {
    rows,
    pagedRows,
    page,
    size,
    totalPages,
    totalRecords,
    rangeInfo,
    setPage,
    changeSize,
    clearRows,
    obsRow,
    openObservations,
    closeObservations,
  };
};
