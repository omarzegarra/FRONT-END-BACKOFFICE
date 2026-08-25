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
import { useGetRejected } from "../hooks/useGetRejected";
import { useRelatedPermissions } from "../hooks/useRelatedPermissions";
import { RejectedRows } from "./RejectedRows";
import { RelatedManagementModal } from "./RelatedManagementModal";

const TABLE_REJECTED_COLUMNS = [
  { id: "rejectionType", label: "Tipo", width: "130px" },
  { id: "company", label: "Empresa", width: "175px" },
  { id: "documentNumber", label: "N° Documento", width: "175px" },
  { id: "name", label: "Nombre/Razón social", width: "200px" },
  { id: "position", label: "Cargo", width: "175px" },
  { id: "rejectedBy", label: "Rechazado por", width: "150px" },
  { id: "rejectionDate", label: "Fecha de rechazo", width: "170px" },
  { id: "requestedBy", label: "Solicitado por", width: "150px" },
  { id: "rejectionCount", label: "Veces rechazado", width: "120px" },
  { id: "acciones", label: "Acciones", width: "120px" },
];

export const RejectedTable = () => {
  const {
    rejectedList,
    isFetchingRejectedList,
    isLoadingRejectedList,
    setUrlPage,
    totalPages,
    totalElement,
    page,
    size,
  } = useGetRejected();
  const { permisos } = useRelatedPermissions();

  const { parentRef, virtualizer } = useVirtualizedRows({
    items: rejectedList,
    estimateSize: 200,
  });

  // Mismo caso que en gestion-aprobacion: al editar/reenviar el último
  // rechazado de la página, el SP devuelve 0 filas y con ellas se pierde el
  // total real (viaja embebido en cada fila via COUNT(*) OVER()). No se
  // puede confiar en totalPages cuando la lista viene vacía -- se retrocede
  // una página, que sí trae metadata correcta.
  useEffect(() => {
    if (isFetchingRejectedList || page <= 1) return;
    if (rejectedList.length === 0) {
      setUrlPage({ page: page - 1, size });
    }
  }, [isFetchingRejectedList, rejectedList.length, page, size, setUrlPage]);

  return (
    <>
      <RelatedManagementModal />
      <Box sx={{ marginTop: "20px", paddingX: { xs: "20px", lg: "0" } }}>
        {isLoadingRejectedList ? (
          <Skeleton variant="rectangular" height="400px" />
        ) : (
          <CustomTableContainer
            classNameTable="w-full table-fixed"
            data={virtualizer.getVirtualItems()}
            parentRef={parentRef}
          >
            <CustomTableHead>
              <TableRow>
                {TABLE_REJECTED_COLUMNS.filter(
                  (col) => permisos.puedeEditar || col.id !== "acciones"
                ).map((col) => (
                  <CustomTableCell align="center" width={col.width} key={col.id}>
                    {col.label}
                  </CustomTableCell>
                ))}
              </TableRow>
            </CustomTableHead>
            <CustomTableBody virtualizer={virtualizer}>
              {virtualizer.getVirtualItems().map((virtualRow) => {
                const row = rejectedList[virtualRow.index];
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
                    <RejectedRows
                      key={virtualRow.index}
                      dataTable={row}
                      puedeEditar={permisos.puedeEditar}
                    />
                  </TableRow>
                );
              })}
            </CustomTableBody>
          </CustomTableContainer>
        )}

        <div className="mt-[25px] mb-3 flex justify-between w-full">
          {isLoadingRejectedList ? (
            <Skeleton variant="rectangular" height={50} className="w-full" />
          ) : (
            <>
              <TotalElementSelect
                totalElement={totalElement}
                setUrlParams={setUrlPage}
                size={size}
              />
              <PaginationTable
                totalPages={totalPages}
                setUrlParams={setUrlPage}
                pageParams={page}
              />
            </>
          )}
        </div>
      </Box>
    </>
  );
};
