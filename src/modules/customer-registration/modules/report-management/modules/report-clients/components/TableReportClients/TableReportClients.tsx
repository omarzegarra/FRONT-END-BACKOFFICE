"use client";

import {
  Box,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { useReportClients } from "../../hooks/useReportClients";

const STATUS_COLOR: Record<string, string> = {
  "Pendiente": "#FFA500",
  "Aprobado Final": "#28a745",
  "Ficha en Revisión": "#17a2b8",
  "Observado": "#9E9E9E",
  "Rechazado": "#dc3545",
  "Suspendido": "#6c757d",
};

const STATUS_LABEL: Record<string, string> = {
  "Aprobado Final": "Aprobado",
};

const TABLE_COLUMNS = [
  { key: "empresa", label: "Empresa", width: "100px" },
  { key: "estado", label: "Estado", width: "120px" },
  { key: "codigoCliente", label: "Código de Cliente", width: "120px" },
  { key: "nombreDenominacion", label: "Nombre/Denominación", width: "190px" },
  { key: "tipoDocumento", label: "Tipo de Documento", width: "120px" },
  { key: "numeroDocumento", label: "N° de Documento", width: "120px" },
  { key: "tipoVinculacion", label: "Tipo de Vinculación", width: "120px" },
  { key: "rut", label: "RUT", width: "100px" },
  { key: "tipoRegimen", label: "Tipo de Régimen", width: "120px" },
  { key: "funcionario", label: "Funcionario", width: "130px" },
];

export const TableReportClients = () => {
  const {
    data,
    isFetching,
    totalPages,
    totalElements,
    urlParams,
    setUrlParams,
    hasSearched,
  } = useReportClients();

  return (
    <Box sx={{ marginTop: "20px", paddingX: { xs: "20px", lg: "0" } }}>
      <TableContainer
        sx={{
          paddingBottom: "20px",
          overflow: "auto",
          "&::-webkit-scrollbar": { height: "18px" },
          "&::-webkit-scrollbar-track": {
            background: "#74C947",
            borderRadius: "10px",
            height: "18px",
          },
          "&::-webkit-scrollbar-thumb": {
            background: "#FFFFFF",
            borderRadius: "10px",
            border: "2px solid transparent",
            backgroundClip: "content-box",
          },
        }}
      >
        <Table sx={{
          minWidth: "max-content",
        }}>
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: "skyblue.600",
              }}
            >
              {TABLE_COLUMNS.map((col) => (
                <TableCell
                  key={col.key}
                  align="center"
                  sx={{
                    fontSize: "13px",
                    whiteSpace: "normal",
                    wordBreak: "break-word",
                    width: col.width,
                  }}
                >
                  {col.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {isFetching ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={`skeleton-${i}`}>
                  {TABLE_COLUMNS.map((col) => (
                    <TableCell key={col.key} align="center">
                      <Skeleton variant="text" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : !hasSearched ? (
              <TableRow>
                <TableCell
                  colSpan={TABLE_COLUMNS.length}
                  align="center"
                  sx={{ py: 4, color: "#6B7280" }}
                >
                  Seleccione los filtros y presione Buscar para ver resultados
                </TableCell>
              </TableRow>
            ) : data.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={TABLE_COLUMNS.length}
                  align="center"
                  sx={{ py: 4 }}
                >
                  No se encontraron resultados
                </TableCell>
              </TableRow>
            ) : (
              data.map((row, index) => (
                <TableRow
                  key={`${row.codigoCliente}-${index}`}
                  sx={{

                    backgroundColor:
                      index % 2 === 0 ? "#FFFFFF" : "#F8F9FA",
                    "&:hover": { backgroundColor: "#EDF2F7" },
                  }}
                >
                  <TableCell align="center" sx={{ fontSize: "13px", width: "120px" }}>
                    {row.empresa}
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px", width: "120px" }}>
                    <Box sx={{ display: "flex", justifyContent: "center" }}>
                      <div
                        className="py-2.5 px-3 rounded-[5px] text-white font-medium text-sm w-max"
                        style={{
                          backgroundColor: STATUS_COLOR[row.estado] || "#9E9E9E",
                        }}
                      >
                        {STATUS_LABEL[row.estado] || row.estado}
                      </div>
                    </Box>
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px", width: "120px" }}>
                    {row.codigoCliente}
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px", width: "120px" }}>
                    {row.nombreDenominacion}
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px", width: "120px" }}>
                    {row.tipoDocumento}
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px", width: "120px" }}>
                    {row.numeroDocumento}
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px", width: "120px" }}>
                    {row.tipoVinculacion}
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px", width: "100px" }}>
                    {row.rut}
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px", width: "120px" }}>
                    {row.tipoRegimen}
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px", width: "120px" }}>
                    {row.funcionario}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {hasSearched && (
        <div className="mt-[25px] mb-3 flex justify-between">
          <TotalElementSelect
            totalElement={totalElements}
            setUrlParams={setUrlParams}
            size={urlParams.size}
            lastOpntion={totalElements}
          />
          <PaginationTable
            totalPages={totalPages}
            setUrlParams={setUrlParams}
            pageParams={urlParams.page}
          />
        </div>
      )}
    </Box>
  );
};
