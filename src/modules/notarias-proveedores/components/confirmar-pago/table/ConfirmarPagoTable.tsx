"use client";

import {
  IconButton,
  Paper,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Tooltip,
} from "@mui/material";
import {
  ArrowLeftTableIcon,
  DocumentDollarIcon,
  DollarCircleIcon,
  EyeOutlineIcon,
} from "@global/icons";
import { generatePaginationNumber } from "@global/utils/generatePaginationNumber";
import { ISolicitudItem } from "modules/notarias-proveedores/interfaces/response/solicitud.interface";
import { ConfirmarPagoTableColumns } from "./ConfirmarPagoTableColumns";

const PAGE_SIZE_OPTIONS = [5, 10, 25];

const ESTADO_BADGE: Record<string, string> = {
  pendiente: "bg-[#FDF6D8] text-[#CA8A04]",
  pagado: "bg-[#E7F7EE] text-[#12AC59]",
  facturado: "bg-[#F3F4F6] text-[#374151]",
  rechazado: "bg-[#FDE6E6] text-[#EC0000]",
};

const getBadgeClass = (estadoDesc: string) =>
  ESTADO_BADGE[estadoDesc.trim().toLowerCase()] ?? "bg-[#F3F4F6] text-[#374151]";

const toTitleCase = (str: string) =>
  str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

const formatFecha = (fecha: string) => {
  if (!fecha) return "";
  const [year, month, day] = fecha.split("-");
  return `${day}-${month}-${year}`;
};

interface Props {
  data: ISolicitudItem[];
  totalItems: number;
  isFetching: boolean;
  page: number;
  size: number;
  onChangePage: (page: number) => void;
  onChangeSize: (size: number) => void;
  onPagar: (row: ISolicitudItem) => void;
  onVista: (row: ISolicitudItem) => void;
  onDetalle: (row: ISolicitudItem) => void;
}

export const ConfirmarPagoTable = ({
  data,
  totalItems,
  isFetching,
  page,
  size,
  onChangePage,
  onChangeSize,
  onPagar,
  onVista,
  onDetalle,
}: Props) => {
  const totalPages = Math.ceil(totalItems / size);

  const goToPage = (target: number | string) => {
    if (target === "..." || +target < 1 || +target > totalPages) return;
    onChangePage(+target);
  };

  if (isFetching) {
    return <Skeleton variant="rectangular" height={200} className="rounded-xl" />;
  }

  return (
    <div className="bg-white rounded-xl overflow-hidden">
      <TableContainer component={Paper} elevation={0} sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 650, "& .MuiTableCell-root": { fontSize: "0.8rem" } }}>
          <ConfirmarPagoTableColumns />
          <TableBody>
            {data.map((row) => (
              <TableRow
                key={row.id}
                sx={{
                  "&:last-child td, &:last-child th": { border: 0 },
                  "&:hover": { backgroundColor: "#F8FBFF" },
                  "& td": { borderBottom: "1px solid #E7E9EB" },
                }}
              >
                <TableCell align="center" sx={{ color: "#374151" }}>{row.id}</TableCell>
                <TableCell align="left" sx={{ color: "#374151" }}>{row.proveedorIdDesc}</TableCell>
                <TableCell align="left" sx={{ color: "#374151" }}>{row.razonsocial}</TableCell>
                <TableCell align="center" sx={{ color: "#374151", whiteSpace: "nowrap" }}>{formatFecha(row.fecha)}</TableCell>
                <TableCell align="left" sx={{ color: "#374151" }}>{row.usuCrea}</TableCell>
                <TableCell align="center">
                  <span
                    className={`inline-flex items-center justify-center w-[120px] h-[34px] px-[16px] rounded-[5px] text-sm font-medium ${getBadgeClass(row.estadoDesc)}`}
                  >
                    {toTitleCase(row.estadoDesc)}
                  </span>
                </TableCell>
                <TableCell align="center">
                  <div className="flex items-center justify-center gap-1">
                    {(() => {
                      const hasDetalle = (row.total ?? 0) > 0 || (row.pagosRegistrales?.length ?? 0) > 0;
                      return (
                        <Tooltip title={hasDetalle ? "Ver detalle" : "Sin comprobante ni pago registral"}>
                          <span>
                            <IconButton size="small" onClick={() => hasDetalle && onDetalle(row)} disabled={!hasDetalle}>
                              <EyeOutlineIcon sx={{ fontSize: 22, color: hasDetalle ? "#1164E7" : "#9FA4BC" }} />
                            </IconButton>
                          </span>
                        </Tooltip>
                      );
                    })()}
                    {row.estado === 4 ? (
                      <Tooltip title="Ver pago">
                        <IconButton size="small" onClick={() => onVista(row)}>
                          <DocumentDollarIcon sx={{ fontSize: 22, color: "#1164E7" }} />
                        </IconButton>
                      </Tooltip>
                    ) : (() => {
                      const pagoMasivoOk = row.estMasivo === 2;
                      const puedeConfirmar = row.estado === 3 && pagoMasivoOk;
                      const tooltip = row.estado !== 3
                        ? ""
                        : !pagoMasivoOk
                          ? "Falta hacer el pago masivo"
                          : "Registrar pago";
                      return (
                        <Tooltip title={tooltip}>
                          <span>
                            <IconButton
                              size="small"
                              disabled={!puedeConfirmar}
                              onClick={() => onPagar(row)}
                            >
                              <DollarCircleIcon sx={{ fontSize: 22, color: puedeConfirmar ? "#1164E7" : "#9FA4BC" }} />
                            </IconButton>
                          </span>
                        </Tooltip>
                      );
                    })()}
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {data.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 4, color: "#9FA4BC", fontSize: "0.85rem" }}>
                  No se encontraron solicitudes
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {totalItems > 0 && (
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
            <span>de {totalItems} entradas</span>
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
