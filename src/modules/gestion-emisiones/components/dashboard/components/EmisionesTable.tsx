"use client";
import { useRouter, useParams } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Box,
  Chip,
} from "@mui/material";
import {
  CalendarIcon,
  ArrowsExchangeIcon,
  PencilEditIcon,
  EyeIcon,
} from "@global/icons";
import { TablePagination } from "modules/gestion-emisiones/shared/TablePagination";

interface EmisionData {
  id: string;
  emision: string;
  moneda: string;
  emisor: string;
  tipoInstrumento: string;
  valores: number;
  valorNominal: number;
  tasaTea: string;
  tipoTasa: string;
  fechaEmision: string;
  fechaVcto: string;
  estado: string;
}

interface EmisionesTableProps {
  data: EmisionData[];
  mode?: "emisiones" | "revision";
  fila: number;
  pagina: number;
  total: number;
  onPageChange: (page: number) => void;
  onRowsChange: (rows: number) => void;
}

const normalizeLabel = (estado: string): string => {
  if (estado === "Autorizado") return "Vigente";
  if (estado === "Rechazado" || estado === "2" || estado === "RECHAZADO")
    return "Rechazado";
  return estado || "Pendiente";
};

const getStatusStyles = (estado: string) => {
  const normalized = normalizeLabel(estado);
  switch (normalized) {
    case "Pendiente":
      return { backgroundColor: "#FFFAE1", color: "#D4A017" };
    case "Vigente":
      return { backgroundColor: "#E1F9F0", color: "#28C76F" };
    case "Rechazado":
      return { backgroundColor: "#FCEAE9", color: "#EA5455" };
    default:
      return { backgroundColor: "#F2F4F7", color: "#667085" };
  }
};

export const EmisionesTable = ({
  data,
  mode = "emisiones",
  fila,
  pagina,
  total,
  onPageChange,
  onRowsChange,
}: EmisionesTableProps) => {
  const router = useRouter();
  const { patrimonioSlug } = useParams();
  const emisorMap: Record<string, string> = {
    EMI1: "BCP",
    EMI2: "Banco de Crédito del Perú",
    EMI3: "Interbank",
    EMI4: "Scotiabank",
    EMI5: "MiBanco",
  };

  return (
    <Box>
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: "10px",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.05)",
          border: "none",
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#EFF4FF", height: "56px" }}>
              {[
                "Emisión",
                "Moneda",
                "Emisor",
                "Tipo de instrumento",
                "Valores",
                "Valor nominal",
                "Tasa (%)",
                "Tipo tasa",
                "Fecha emisión",
                "Fecha de vcto.",
                "Estado",
                "Acción",
              ].map((h, i) => (
                <TableCell
                  key={h}
                  sx={{
                    color: "#14205B",
                    fontWeight: 600,
                    borderBottom: "1px solid #E4E7EC",
                    pl: i === 0 ? "24px" : undefined,
                    textAlign:
                      i >= 4 && i <= 6
                        ? "center"
                        : i === 5
                          ? "right"
                          : undefined,
                    pr: i === 10 ? "24px" : undefined,
                  }}
                >
                  {h}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row) => (
              <TableRow key={row.id} sx={{ height: "56px" }}>
                <TableCell
                  sx={{
                    color: "#344054",
                    pl: "24px",
                    borderBottom: "1px solid #F2F4F7",
                  }}
                >
                  {row.emision}
                </TableCell>
                <TableCell
                  sx={{ color: "#344054", borderBottom: "1px solid #F2F4F7" }}
                >
                  {row.moneda}
                </TableCell>
                <TableCell
                  sx={{ color: "#344054", borderBottom: "1px solid #F2F4F7" }}
                >
                  {emisorMap[row.emisor] ?? row.emisor}
                </TableCell>
                <TableCell
                  sx={{ color: "#344054", borderBottom: "1px solid #F2F4F7" }}
                >
                  {row.tipoInstrumento}
                </TableCell>
                <TableCell
                  sx={{
                    color: "#344054",
                    textAlign: "center",
                    borderBottom: "1px solid #F2F4F7",
                  }}
                >
                  {row.valores}
                </TableCell>
                <TableCell
                  sx={{
                    color: "#344054",
                    textAlign: "right",
                    borderBottom: "1px solid #F2F4F7",
                  }}
                >
                  {row.valorNominal.toLocaleString()}
                </TableCell>
                <TableCell
                  sx={{
                    color: "#344054",
                    textAlign: "center",
                    borderBottom: "1px solid #F2F4F7",
                  }}
                >
                  {row.tasaTea
                    ? Number(String(row.tasaTea).replace("%", ""))
                    : ""}
                </TableCell>
                <TableCell
                  sx={{
                    color: "#344054",
                    textAlign: "center",
                    borderBottom: "1px solid #F2F5F7",
                  }}
                >
                  {row.tipoTasa || "TEA"}
                </TableCell>
                <TableCell
                  sx={{ color: "#344054", borderBottom: "1px solid #F2F4F7" }}
                >
                  {row.fechaEmision}
                </TableCell>
                <TableCell
                  sx={{ color: "#344054", borderBottom: "1px solid #F2F4F7" }}
                >
                  {row.fechaVcto}
                </TableCell>
                <TableCell
                  sx={{
                    textAlign: "center",
                    borderBottom: "1px solid #F2F4F7",
                  }}
                >
                  <Chip
                    label={normalizeLabel(row.estado)}
                    sx={{
                      ...getStatusStyles(row.estado),
                      fontWeight: 700,
                      borderRadius: "6px",
                      height: "28px",
                      fontSize: "12px",
                      width: "100px",
                    }}
                  />
                </TableCell>
                <TableCell
                  sx={{
                    textAlign: "center",
                    pr: "24px",
                    borderBottom: "1px solid #F2F4F7",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      gap: "12px",
                      justifyContent: "center",
                    }}
                  >
                    {mode === "revision" ? (
                      <>
                        <IconButton
                          size="small"
                          sx={{ color: "#1164E7", p: "0px" }}
                          onClick={() =>
                            router.push(
                              `/intranet/gestion-emisiones/revision/${patrimonioSlug}/${row.id}`,
                            )
                          }
                        >
                          <EyeIcon sx={{ fontSize: "24px" }} />
                        </IconButton>
                        <IconButton
                          size="small"
                          sx={{ color: "#1164E7", p: "0px" }}
                          onClick={() =>
                            router.push(
                              `/intranet/gestion-emisiones/revision/${patrimonioSlug}/${row.id}/gestion-valores`,
                            )
                          }
                        >
                          <ArrowsExchangeIcon sx={{ fontSize: "24px" }} />
                        </IconButton>
                      </>
                    ) : (
                      <>
                        {(() => {
                          const isApproved =
                            normalizeLabel(row.estado) === "Vigente" ||
                            row.estado === "Autorizado" ||
                            row.estado === "Vigente";
                          return (
                            <>
                              <IconButton
                                size="small"
                                sx={{ color: "#1164E7", p: "0px" }}
                                onClick={() =>
                                  router.push(
                                    `/intranet/gestion-emisiones/emisiones/${patrimonioSlug}/${row.id}/cronograma`,
                                  )
                                }
                              >
                                <CalendarIcon sx={{ fontSize: "24px" }} />
                              </IconButton>
                              <IconButton
                                size="small"
                                sx={{ color: "#1164E7", p: "0px" }}
                                onClick={() =>
                                  router.push(
                                    `/intranet/gestion-emisiones/emisiones/${patrimonioSlug}/${row.id}/gestion-valores`,
                                  )
                                }
                              >
                                <ArrowsExchangeIcon sx={{ fontSize: "24px" }} />
                              </IconButton>
                              <IconButton
                                size="small"
                                disabled={isApproved}
                                title={
                                  isApproved
                                    ? "Emisión aprobada (no se puede editar)"
                                    : "Editar emisión"
                                }
                                sx={{
                                  color: isApproved ? "#C8C8C8" : "#1164E7",
                                  p: "0px",
                                  cursor: isApproved
                                    ? "not-allowed"
                                    : "pointer",
                                }}
                                onClick={() => {
                                  if (!isApproved) {
                                    router.push(
                                      `/intranet/gestion-emisiones/emisiones/${patrimonioSlug}/${row.id}/edit`,
                                    );
                                  }
                                }}
                              >
                                <PencilEditIcon sx={{ fontSize: "24px" }} />
                              </IconButton>
                            </>
                          );
                        })()}
                      </>
                    )}
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        total={total}
        fila={fila}
        pagina={pagina}
        onPageChange={onPageChange}
        onRowsChange={onRowsChange}
      />
    </Box>
  );
};
