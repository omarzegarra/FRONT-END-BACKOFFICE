"use client";

import { Box, Skeleton, TableRow, Tooltip } from "@mui/material";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { EyeFillIcon } from "@global/icons";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { IRelatedFormat } from "../interfaces/related-management.interface";

const COLUMNS = [
  { id: "company", label: "Empresa", width: "180px" },
  { id: "documentType", label: "Tipo Documento", width: "150px" },
  { id: "documentNumber", label: "N° Documento", width: "150px" },
  { id: "name", label: "Nombre/Razón social", width: "220px" },
  { id: "affiliationType", label: "Tipo de vinculación", width: "180px" },
  { id: "state", label: "Estado", width: "120px" },
  { id: "acciones", label: "Acciones", width: "100px" },
];

const dash = (value: string | null | undefined) => value?.trim() || "-";

interface Props {
  dataTable: IRelatedFormat[];
  isLoading: boolean;
  buscado: boolean;
  totalPages: number;
  totalElement: number;
  page: number;
  size: number;
  setUrlPage: (data: Partial<{ page: number; size: number }>) => void;
  onVer: (id: number) => void;
}

export const ConsultaVinculadosTable = ({
  dataTable,
  isLoading,
  buscado,
  totalPages,
  totalElement,
  page,
  size,
  setUrlPage,
  onVer,
}: Props) => {
  const { parentRef, virtualizer } = useVirtualizedRows({
    items: dataTable,
    estimateSize: 60,
  });

  if (!buscado) {
    return (
      <Box sx={{ marginTop: "20px", paddingX: { xs: "20px", lg: "0" } }} className="text-center text-gray-400 py-10">
        Ingrese Nombre/Razón social o Nro. Documento y presione Buscar.
      </Box>
    );
  }

  return (
    <Box sx={{ marginTop: "20px", paddingX: { xs: "20px", lg: "0" } }}>
      {isLoading ? (
        <Skeleton variant="rectangular" height="400px" />
      ) : dataTable.length === 0 ? (
        <div className="text-center text-gray-400 py-10">No existe vinculación para el dato ingresado.</div>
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
                  <CustomTableCell width="180px" align="center">{dash(row.company)}</CustomTableCell>
                  <CustomTableCell width="150px" align="center">{dash(row.documentType)}</CustomTableCell>
                  <CustomTableCell width="150px" align="center">{dash(row.documentNumber)}</CustomTableCell>
                  <CustomTableCell width="220px" align="center">{dash(row.name)}</CustomTableCell>
                  <CustomTableCell width="180px" align="center">{dash(row.affiliationType)}</CustomTableCell>
                  <CustomTableCell width="120px" align="center">
                    <span
                      className={`px-4 py-1.5 rounded-md text-sm font-medium text-white inline-block ${
                        row.status === "A" ? "bg-green-500" : "bg-red-500"
                      }`}
                    >
                      {row.status === "A" ? "Activo" : "Inactivo"}
                    </span>
                  </CustomTableCell>
                  <CustomTableCell width="100px" align="center">
                    <button type="button" onClick={() => onVer(row.id)} className="cursor-pointer text-blue-200">
                      <Tooltip title="Ver detalle" placement="top" arrow>
                        <span>
                          <EyeFillIcon />
                        </span>
                      </Tooltip>
                    </button>
                  </CustomTableCell>
                </TableRow>
              );
            })}
          </CustomTableBody>
        </CustomTableContainer>
      )}

      {buscado && !isLoading && dataTable.length > 0 && (
        <div className="mt-[25px] mb-3 flex justify-between w-full">
          <TotalElementSelect totalElement={totalElement} setUrlParams={setUrlPage} size={size} />
          <PaginationTable totalPages={totalPages} setUrlParams={setUrlPage} pageParams={page} />
        </div>
      )}
    </Box>
  );
};
