"use client";

import { useEffect } from "react";
import { Box, Skeleton, TableRow } from "@mui/material";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetPendingLotes } from "../hooks/useGetPendingLotes";
import { PendingLotesRows } from "./PendingLotesRows";
import { LoteDetailModal } from "./LoteDetailModal";

const COLUMNS = [
  { id: "fileName", label: "Archivo", width: "220px" },
  { id: "requestedBy", label: "Solicitado por", width: "150px" },
  { id: "requestDate", label: "Fecha de carga", width: "170px" },
  { id: "totalRows", label: "Total registros", width: "120px" },
  { id: "pending", label: "Pendientes", width: "120px" },
  { id: "acciones", label: "Ver", width: "100px" },
];

export const PendingLotesTable = () => {
  const { loteList, isFetching, isLoading, setUrlPage, totalPages, totalElement, page, size } = useGetPendingLotes();
  const { parentRef, virtualizer } = useVirtualizedRows({ items: loteList, estimateSize: 200 });

  // Mismo caso que en Individual: si el lote completo desaparece de esta
  // página, el SP devuelve 0 filas y con ellas se pierde el TOTAL_REGISTROS
  // real (viaja embebido en cada fila via COUNT(*) OVER()). No se puede
  // confiar en totalPages cuando la lista viene vacía -- se retrocede una
  // página, que sí trae metadata correcta.
  useEffect(() => {
    if (isFetching || page <= 1) return;
    if (loteList.length === 0) {
      setUrlPage({ page: page - 1, size });
    }
  }, [isFetching, loteList.length, page, size, setUrlPage]);

  return (
    <>
      <LoteDetailModal />
      <Box sx={{ marginTop: "20px", paddingX: { xs: "20px", lg: "0" } }}>
        {isLoading ? (
          <Skeleton variant="rectangular" height="400px" />
        ) : loteList.length === 0 ? (
          <div className="text-center py-10 text-gray-400">No hay cargas masivas pendientes.</div>
        ) : (
          <CustomTableContainer classNameTable="w-full table-fixed" data={virtualizer.getVirtualItems()} parentRef={parentRef}>
            <CustomTableHead>
              <TableRow>
                {COLUMNS.map((col) => (
                  <CustomTableCell align="center" width={col.width} key={col.id}>
                    {col.label}
                  </CustomTableCell>
                ))}
              </TableRow>
            </CustomTableHead>
            <CustomTableBody virtualizer={virtualizer}>
              {virtualizer.getVirtualItems().map((virtualRow) => {
                const row = loteList[virtualRow.index];
                return (
                  <TableRow
                    data-index={virtualRow.index}
                    key={virtualRow.index}
                    ref={virtualizer.measureElement}
                    style={{
                      transform: `translateY(${virtualRow.start}px)`,
                      position: "absolute",
                      width: "100%",
                      backgroundColor: "#FFF",
                      display: "table",
                      tableLayout: "fixed",
                    }}
                  >
                    <PendingLotesRows key={virtualRow.index} dataTable={row} />
                  </TableRow>
                );
              })}
            </CustomTableBody>
          </CustomTableContainer>
        )}

        <div className="mt-[25px] mb-3 flex justify-between w-full">
          {isLoading ? (
            <Skeleton variant="rectangular" height={50} className="w-full" />
          ) : (
            <>
              <TotalElementSelect totalElement={totalElement} setUrlParams={setUrlPage} size={size} />
              <div className="flex items-center gap-3">
                {totalPages > 0 && (
                  <span className="text-sm text-gray-500 whitespace-nowrap">
                    Página {page} de {totalPages}
                  </span>
                )}
                <PaginationTable totalPages={totalPages} setUrlParams={setUrlPage} pageParams={page} />
              </div>
            </>
          )}
        </div>
      </Box>
    </>
  );
};
