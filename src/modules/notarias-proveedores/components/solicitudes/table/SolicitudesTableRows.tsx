"use client";

import { TableBody, TableCell, TableRow, IconButton, Tooltip } from "@mui/material";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import { ISolicitudItem } from "modules/notarias-proveedores/interfaces/response/solicitud.interface";

interface Props {
  data: ISolicitudItem[];
}

const ESTADO_BADGE: Record<string, string> = {
  pendiente: "bg-[#FDF6D8] text-[#CA8A04]",
  pagado:    "bg-[#E7F7EE] text-[#12AC59]",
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

export const SolicitudesTableRows = ({ data }: Props) => {
  const router = useRouter();

  return (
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
          <TableCell align="center" sx={{ fontSize: "0.8rem", color: "#374151" }}>{row.id}</TableCell>
          <TableCell align="left"   sx={{ fontSize: "0.8rem", color: "#374151" }}>{row.proveedorIdDesc}</TableCell>
          <TableCell align="left"   sx={{ fontSize: "0.8rem", color: "#374151" }}>{row.razonsocial}</TableCell>
          <TableCell align="center" sx={{ fontSize: "0.8rem", color: "#374151", whiteSpace: "nowrap" }}>{formatFecha(row.fecha)}</TableCell>
          <TableCell align="left"   sx={{ fontSize: "0.8rem", color: "#374151" }}>{row.usuCrea}</TableCell>
          <TableCell align="center" sx={{ fontSize: "0.8rem" }}>
            <span className={`inline-flex items-center justify-center w-[120px] h-[34px] px-[16px] rounded-[5px] text-sm font-medium ${getBadgeClass(row.estadoDesc)}`}>
              {toTitleCase(row.estadoDesc)}
            </span>
          </TableCell>
          <TableCell align="center" sx={{ padding: "4px" }}>
            {(() => {
              const canEdit =
                row.estado === 1 &&
                (!row.comprobantes || row.comprobantes.length === 0) &&
                (!row.pagosRegistrales || row.pagosRegistrales.length === 0);
              return (
                <Tooltip title={canEdit ? "Editar" : "No se puede editar: la solicitud tiene comprobantes, pagos registrales"}>
                  <span>
                    <IconButton
                      size="small"
                      disabled={!canEdit}
                      onClick={() => router.push(`/intranet/notarias/lista-soliciudes/solicitud-form?id=${row.id}`)}
                      sx={{ color: canEdit ? "#1164E7" : undefined }}
                    >
                      <PencilSquareIcon className="w-8 h-8" />
                    </IconButton>
                  </span>
                </Tooltip>
              );
            })()}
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
  );
};
