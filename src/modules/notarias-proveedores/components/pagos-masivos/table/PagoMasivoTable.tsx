"use client";

import {
  Checkbox,
  Paper,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
} from "@mui/material";
import { PagoMasivoTableColumns } from "./PagoMasivoTableColumns";
import { ArrowLeftTableIcon } from "@global/icons";
import { generatePaginationNumber } from "@global/utils/generatePaginationNumber";
import { IPagoMasivoItem } from "modules/notarias-proveedores/interfaces/response/solicitud.interface";

const PAGE_SIZE_OPTIONS = [5, 10, 25];

const formatFecha = (fecha: string) => {
  if (!fecha) return "";
  if (fecha.length === 8 && !fecha.includes("/") && !fecha.includes("-")) {
    return `${fecha.substring(6, 8)}/${fecha.substring(4, 6)}/${fecha.substring(0, 4)}`;
  }
  return fecha;
};

const formatCurrency = (amount: number | string) =>
  new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

interface Props {
  data: IPagoMasivoItem[];
  isFetching: boolean;
  selected: string[];
  onChangeSelected: (selected: string[]) => void;
  page: number;
  size: number;
  onChangePage: (page: number) => void;
  onChangeSize: (size: number) => void;
}

export const PagoMasivoTable = ({
  data,
  isFetching,
  selected,
  onChangeSelected,
  page,
  size,
  onChangePage,
  onChangeSize,
}: Props) => {
  const totalPages = Math.max(1, Math.ceil(data.length / size));
  const pagedData = data.slice((page - 1) * size, page * size);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const pageKeys = pagedData.map((r) => r.comprobante);
      onChangeSelected([...new Set([...selected, ...pageKeys])]);
    } else {
      const pageKeys = new Set(pagedData.map((r) => r.comprobante));
      onChangeSelected(selected.filter((c) => !pageKeys.has(c)));
    }
  };

  const handleSelectOne = (comprobante: string, checked: boolean) => {
    if (checked) onChangeSelected([...selected, comprobante]);
    else onChangeSelected(selected.filter((c) => c !== comprobante));
  };

  const goToPage = (target: number | string) => {
    if (target === "..." || +target < 1 || +target > totalPages) return;
    onChangePage(+target);
  };

  const allChecked = pagedData.length > 0 && pagedData.every((r) => selected.includes(r.comprobante));
  const indeterminate = pagedData.some((r) => selected.includes(r.comprobante)) && !allChecked;

  if (isFetching) {
    return <Skeleton variant="rectangular" height={200} className="rounded-xl" />;
  }

  return (
    <div className="bg-white rounded-xl overflow-hidden">
      <TableContainer component={Paper} elevation={0} sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 900, "& .MuiTableCell-root": { fontSize: "0.8rem" } }}>
          <PagoMasivoTableColumns
            allChecked={allChecked}
            indeterminate={indeterminate}
            onSelectAll={handleSelectAll}
          />
          <TableBody>
            {pagedData.map((row, idx) => {
              const checked = selected.includes(row.comprobante);
              return (
                <TableRow
                  key={`${row.comprobante}-${idx}`}
                  sx={{
                    "&:last-child td, &:last-child th": { border: 0 },
                    "&:hover": { backgroundColor: "#F8FBFF" },
                    "& td": { borderBottom: "1px solid #E7E9EB" },
                  }}
                >
                  <TableCell align="center" padding="checkbox">
                    <Checkbox
                      color="primary"
                      checked={checked}
                      onChange={(e) => handleSelectOne(row.comprobante, e.target.checked)}
                    />
                  </TableCell>
                  <TableCell align="center" sx={{ color: "#374151", whiteSpace: "nowrap" }}>
                    {formatFecha(row.fechaEmision)}
                  </TableCell>
                  <TableCell align="left" sx={{ color: "#374151" }}>{row.pagadorRazonSocial}</TableCell>
                  <TableCell align="left" sx={{ color: "#374151" }}>
                    <div>{row.proveedor}</div>
                    <div className="text-[#9FA4BC] text-xs">{row.ruc}</div>
                  </TableCell>
                  <TableCell align="left" sx={{ color: "#374151" }}>{row.comprobante}</TableCell>
                  <TableCell align="left" sx={{ color: "#374151" }}>{row.detalle}</TableCell>
                  <TableCell align="right" sx={{ color: "#374151", whiteSpace: "nowrap" }}>
                    {row.descMoneda} {formatCurrency(row.total)}
                  </TableCell>
                  <TableCell align="left" sx={{ color: "#374151" }}>{row.bancoCargo}</TableCell>
                  <TableCell align="left" sx={{ color: "#374151" }}>{row.bancoAbono}</TableCell>
                </TableRow>
              );
            })}
            {data.length === 0 && (
              <TableRow>
                <TableCell colSpan={9} align="center" sx={{ py: 4, color: "#9FA4BC", fontSize: "0.85rem" }}>
                  No se encontraron comprobantes
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {data.length > 0 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Mostrar</span>
            <select
              value={size}
              onChange={(e) => {
                onChangeSize(parseInt(e.target.value, 10));
                onChangePage(1);
              }}
              className="border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
            >
              {PAGE_SIZE_OPTIONS.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
            <span>de {data.length} entradas</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => goToPage(page - 1)}
              className="bg-[#F1F7FF] text-blue-400 rounded-lg flex items-center justify-center w-[36px] h-[32px] hover:bg-blue-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ArrowLeftTableIcon sx={{ fontSize: "12px" }} />
            </button>

            {generatePaginationNumber(page, totalPages).map((p, i) => (
              <button
                key={i}
                type="button"
                disabled={p === "..."}
                onClick={() => goToPage(p)}
                className={`rounded-lg flex items-center justify-center min-w-[32px] h-[32px] px-1 text-sm ${
                  p === page
                    ? "bg-blue-400 text-white font-medium"
                    : p === "..."
                      ? "text-gray-400 cursor-default bg-transparent"
                      : "bg-[#F1F7FF] text-blue-400 hover:bg-blue-400 hover:text-white"
                }`}
              >
                {p}
              </button>
            ))}

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => goToPage(page + 1)}
              className="bg-[#F1F7FF] text-blue-400 rounded-lg flex items-center justify-center w-[36px] h-[32px] hover:bg-blue-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ArrowLeftTableIcon sx={{ fontSize: "12px", transform: "rotate(180deg)" }} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
