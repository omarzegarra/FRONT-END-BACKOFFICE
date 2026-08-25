"use client";
import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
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
  Typography,
  CircularProgress,
} from "@mui/material";
import { CalendarIcon, EyeIcon } from "@global/icons";
import { TablePagination } from "modules/gestion-emisiones/shared/TablePagination";
import { InversionistasPosicion } from "modules/gestion-emisiones/types/inversionistasPosicion.types";

interface Investment {
  nemonico: string;
  numeroEmision: number;
  emision: string;
  valorNominal: number;
  valorActual: number;
  valorFuturo: number;
}

interface InvestmentRow extends Investment {
  cantidadNemonicos: number;
  nemonicos: string[];
}

interface ResultsTableProps {
  selectedInvestor: InversionistasPosicion;
  formatCurrency: (amount: number) => string;
  investments?: Investment[];
  isInvestmentsLoading?: boolean;
  variant?: "default" | "cronograma";
  readonlyCronograma?: boolean;
}

const obtenerNumeroEmision = (nemonico: string, numeroEmision: number) => {
  const correlativo = nemonico?.slice(-4);
  if (/^\d{4}$/.test(correlativo)) return String(Number(correlativo));

  if (Number.isInteger(numeroEmision) && numeroEmision > 0) {
    return String(numeroEmision);
  }

  return "-";
};

const consolidarInversionesPorEmision = (
  investments: Investment[],
): InvestmentRow[] => {
  const emisiones = new Map<
    number,
    Omit<InvestmentRow, "nemonicos"> & { nemonicos: Set<string> }
  >();

  investments.forEach((investment) => {
    const numeroEmision = Number(
      obtenerNumeroEmision(investment.nemonico, investment.numeroEmision),
    );
    const existente = emisiones.get(numeroEmision);

    if (existente) {
      existente.valorNominal += investment.valorNominal ?? 0;
      existente.valorActual += investment.valorActual ?? 0;
      existente.valorFuturo += investment.valorFuturo ?? 0;
      existente.nemonicos.add(investment.nemonico);
      existente.cantidadNemonicos = existente.nemonicos.size;
      return;
    }

    emisiones.set(numeroEmision, {
      ...investment,
      numeroEmision,
      cantidadNemonicos: 1,
      nemonicos: new Set([investment.nemonico]),
    });
  });

  return Array.from(emisiones.values())
    .map(({ nemonicos, ...investment }) => ({
      ...investment,
      nemonicos: Array.from(nemonicos).sort(),
    }))
    .sort((a, b) => a.numeroEmision - b.numeroEmision);
};

export const ResultsTable = ({
  selectedInvestor,
  formatCurrency,
  investments = [],
  isInvestmentsLoading = false,
  variant = "default",
  readonlyCronograma = false,
}: ResultsTableProps) => {
  const router = useRouter();
  const [pagina, setPagina] = useState(1);
  const [fila, setFila] = useState(8);

  const tableData = useMemo<InvestmentRow[]>(
    () =>
      variant === "cronograma"
        ? consolidarInversionesPorEmision(investments)
        : investments.map((investment) => ({
            ...investment,
            cantidadNemonicos: 1,
            nemonicos: [investment.nemonico],
          })),
    [investments, variant],
  );

  const total = tableData.length;
  const totalPages = Math.ceil(total / fila);
  const paginatedData = tableData.slice((pagina - 1) * fila, pagina * fila);

  useEffect(() => {
    if (pagina > 1 && (pagina - 1) * fila >= total) {
      setPagina(1);
    }
  }, [total, fila, pagina]);

  const handleRowsChange = (rows: number) => {
    setFila(rows);
    setPagina(1);
  };

  const handleCalendarClick = (mnemonic: string) => {
    const base = `/intranet/gestion-emisiones/inversionista/${selectedInvestor.id}/${mnemonic}/cronograma`;
    router.push(readonlyCronograma ? `${base}?readonly=1` : base);
  };

  const handleConsolidatedCalendarClick = (investment: InvestmentRow) => {
    const params = new URLSearchParams({
      consolidado: "1",
      emision: String(investment.numeroEmision),
      nemonicos: investment.nemonicos.join(","),
    });
    router.push(
      `/intranet/gestion-emisiones/inversionista/${selectedInvestor.id}/${investment.nemonico}/cronograma?${params.toString()}`,
    );
  };

  const handleDetailClick = (mnemonic: string) => {
    router.push(
      `/intranet/gestion-emisiones/inversionista/${selectedInvestor.id}/${mnemonic}/detalle`,
    );
  };

  return (
    <Box>
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: "10px",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.05)",
          border: "none",
          overflow: "hidden",
          backgroundColor: "#FFFFFF",
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#EAF7FF", height: "56px" }}>
              {variant === "cronograma" ? (
                <>
                  <TableCell
                    sx={{
                      color: "#14205B",
                      fontWeight: 600,
                      fontSize: "14px",
                      pl: "24px",
                      borderBottom: "1px solid #E4E7EC",
                    }}
                  >
                    Emisión
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      color: "#14205B",
                      fontWeight: 600,
                      fontSize: "14px",
                      borderBottom: "1px solid #E4E7EC",
                    }}
                  >
                    Cantidad de nemónicos
                  </TableCell>
                </>
              ) : (
                <TableCell
                  sx={{
                    color: "#14205B",
                    fontWeight: 600,
                    fontSize: "14px",
                    pl: "24px",
                    borderBottom: "1px solid #E4E7EC",
                  }}
                >
                  Mnemónico
                </TableCell>
              )}
              {variant === "default" && (
                <TableCell
                  sx={{
                    color: "#14205B",
                    fontWeight: 600,
                    fontSize: "14px",
                    borderBottom: "1px solid #E4E7EC",
                  }}
                >
                  Emisión
                </TableCell>
              )}
              <TableCell
                align="right"
                sx={{
                  color: "#14205B",
                  fontWeight: 600,
                  fontSize: "14px",
                  borderBottom: "1px solid #E4E7EC",
                }}
              >
                Valor nominal
              </TableCell>
              <TableCell
                align="right"
                sx={{
                  color: "#14205B",
                  fontWeight: 600,
                  fontSize: "14px",
                  borderBottom: "1px solid #E4E7EC",
                }}
              >
                Valor actual
              </TableCell>
              <TableCell
                align="right"
                sx={{
                  color: "#14205B",
                  fontWeight: 600,
                  fontSize: "14px",
                  borderBottom: "1px solid #E4E7EC",
                }}
              >
                Valor futuro
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  color: "#14205B",
                  fontWeight: 600,
                  fontSize: "14px",
                  pr: "24px",
                  borderBottom: "1px solid #E4E7EC",
                }}
              >
                Acción
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isInvestmentsLoading ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: "32px" }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <CircularProgress size={28} sx={{ color: "#1164E7" }} />
                    <Typography fontSize="14px" sx={{ color: "#667085" }}>
                      Cargando inversiones...
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : total === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                  sx={{ py: "32px", color: "#667085" }}
                >
                  <Typography fontSize="14px">
                    No hay emisiones registradas para este inversionista
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              paginatedData.map((inv) => (
                <TableRow
                  key={
                    variant === "cronograma"
                      ? `emision-${inv.numeroEmision}`
                      : inv.nemonico
                  }
                  sx={{
                    height: "56px",
                    "&:hover": { backgroundColor: "#F9FAFB" },
                  }}
                >
                  <TableCell
                    sx={{
                      color: "#344054",
                      fontWeight: 500,
                      fontSize: "14px",
                      pl: "24px",
                      borderBottom: "1px solid #F2F4F7",
                    }}
                  >
                    {variant === "cronograma"
                      ? inv.numeroEmision
                      : inv.nemonico}
                  </TableCell>
                  {variant === "cronograma" && (
                    <TableCell
                      align="center"
                      sx={{
                        color: "#475467",
                        fontSize: "14px",
                        borderBottom: "1px solid #F2F4F7",
                      }}
                    >
                      {inv.cantidadNemonicos}
                    </TableCell>
                  )}
                  {variant === "default" && (
                    <TableCell
                      sx={{
                        color: "#475467",
                        fontSize: "14px",
                        borderBottom: "1px solid #F2F4F7",
                      }}
                    >
                      {obtenerNumeroEmision(inv.nemonico, inv.numeroEmision)}
                    </TableCell>
                  )}
                  <TableCell
                    align="right"
                    sx={{
                      color: "#344054",
                      fontSize: "14px",
                      borderBottom: "1px solid #F2F4F7",
                    }}
                  >
                    {formatCurrency(inv.valorNominal)}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      color: "#344054",
                      fontSize: "14px",
                      borderBottom: "1px solid #F2F4F7",
                    }}
                  >
                    {formatCurrency(inv.valorActual)}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      color: "#344054",
                      fontSize: "14px",
                      borderBottom: "1px solid #F2F4F7",
                    }}
                  >
                    {formatCurrency(inv.valorFuturo)}
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ pr: "24px", borderBottom: "1px solid #F2F4F7" }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "12px",
                      }}
                    >
                      <IconButton
                        size="small"
                        onClick={() =>
                          variant === "cronograma"
                            ? handleConsolidatedCalendarClick(inv)
                            : handleCalendarClick(inv.nemonico)
                        }
                        sx={{
                          p: "4px",
                          color: "#1164E7",
                          "&:hover": { backgroundColor: "#EBF3FF" },
                        }}
                        aria-label={`Ver cronograma de emisión ${inv.numeroEmision}`}
                      >
                        <CalendarIcon />
                      </IconButton>
                      {variant === "default" && (
                        <IconButton
                          size="small"
                          onClick={() => handleDetailClick(inv.nemonico)}
                          sx={{
                            p: "4px",
                            color: "#1164E7",
                            "&:hover": { backgroundColor: "#EBF3FF" },
                          }}
                          aria-label="Ver detalle de inversión"
                        >
                          <EyeIcon />
                        </IconButton>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {total > 0 && (
        <TablePagination
          total={total}
          fila={fila}
          pagina={pagina}
          onPageChange={setPagina}
          onRowsChange={handleRowsChange}
        />
      )}
    </Box>
  );
};
