"use client";

import { Box, Skeleton, TableRow } from "@mui/material";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { useTableRelatedManagement } from "../hooks/useTableRelatedManagement";
import { TABLE_RELATED_MANAGEMENT_COLUMNS } from "../const";
import { RelatedManagementRows } from "./RelatedManagementRows";
import { RelatedManagementModal } from "./RelatedManagementModal";
import { useRelatedPermissions } from "../hooks/useRelatedPermissions";

export const RelatedManagementTable = () => {
  const {
    parentRef,
    virtualizer,
    dataTable,
    isLoadingRelatedList,
    setUrlPage,
    totalPages,
    totalElement,
    page,
    size
  } = useTableRelatedManagement();
  const { permisos } = useRelatedPermissions();

  return (
    <>
      <RelatedManagementModal />
      <Box sx={{ marginTop: "20px", paddingX: { xs: "20px", lg: "0" } }}>
        {isLoadingRelatedList ? (
          <Skeleton variant="rectangular" height="400px" />
        ) : (
          <CustomTableContainer
            classNameTable="w-full table-fixed"
            data={virtualizer.getVirtualItems()}
            parentRef={parentRef}
          >
            <CustomTableHead>
              <TableRow>
                {TABLE_RELATED_MANAGEMENT_COLUMNS.filter(
                  (col) => (permisos.puedeEditar || permisos.puedeEliminar) || col.id !== "acciones"
                ).map((col) => (
                  <CustomTableCell
                    align="center"
                    width={col.width}
                    key={col.id}
                  >
                    {col.label}
                  </CustomTableCell>
                ))}
              </TableRow>
            </CustomTableHead>
            <CustomTableBody virtualizer={virtualizer}>
              {virtualizer.getVirtualItems().map((virtualRow) => {
                const row = dataTable[virtualRow.index];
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
                    <RelatedManagementRows
                      key={virtualRow.index}
                      dataTable={row}
                      puedeEditar={permisos.puedeEditar}
                      puedeEliminar={permisos.puedeEliminar}
                    />
                  </TableRow>
                );
              })}
            </CustomTableBody>
          </CustomTableContainer>
        )}

        <div className="mt-[25px] mb-3 flex justify-between w-full">
          {isLoadingRelatedList ? (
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
