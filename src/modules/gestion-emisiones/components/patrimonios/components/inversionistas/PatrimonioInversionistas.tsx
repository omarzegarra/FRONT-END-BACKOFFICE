"use client";

import { useState } from "react";
import {
  Box,
  CircularProgress,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import { ReceiptEditIcon } from "@global/icons";
import { PatrimonioInversionistaResponse } from "modules/gestion-emisiones/types/patrimonioPosicion.types";
import { formatMontoConSimbolo } from "modules/gestion-emisiones/utils/format.utils";
import { OperacionesPagoModal } from "./OperacionesPagoModal";
import { PatrimoniosPageHeader } from "../shared/PatrimoniosPageHeader";

interface Props {
  nemonico: string;
  codigoPatrimonio: string;
  moneda: "PEN" | "USD";
  inversionistas: PatrimonioInversionistaResponse[];
  isLoading: boolean;
  onBack: () => void;
  onSelectCupones: (codCliente: number | null) => void;
}

export const PatrimonioInversionistas = ({
  nemonico,
  codigoPatrimonio,
  moneda,
  inversionistas,
  isLoading,
  onBack,
  onSelectCupones,
}: Props) => {
  const [inversionistaSeleccionado, setInversionistaSeleccionado] =
    useState<PatrimonioInversionistaResponse | null>(null);

  return (
    <Box sx={{ minHeight: "100vh" }}>
      <PatrimoniosPageHeader
        items={[
          {
            label: "Gestión de Emisiones",
            href: "/intranet/gestion-emisiones",
          },
          {
            label: "Patrimonios",
            href: "/intranet/gestion-emisiones/patrimonios",
          },
          {
            label: codigoPatrimonio,
            href: `/intranet/gestion-emisiones/patrimonios/${encodeURIComponent(codigoPatrimonio)}`,
          },
          { label: nemonico },
          { label: "Inversionistas" },
        ]}
        title="Inversionistas de la emisión"
        onBack={onBack}
      />

      <Typography sx={{ color: "#667085", fontSize: "15px", mb: "16px" }}>
        Selecciona un inversionista de <strong>{nemonico}</strong> para
        gestionar sus pagos.
      </Typography>
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.05)",
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#EAF7FF", height: "56px" }}>
              <TableCell sx={{ color: "#14205B", fontWeight: 600, pl: "24px" }}>
                Inversionista
              </TableCell>
              <TableCell
                align="center"
                sx={{ color: "#14205B", fontWeight: 600 }}
              >
                Valores
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#14205B", fontWeight: 600 }}
              >
                Valor nominal
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "#14205B", fontWeight: 600 }}
              >
                <Tooltip
                  title="Valor nominal + Interés devengado diario prorrateado para este inversionista"
                  arrow
                >
                  <Box
                    component="span"
                    sx={{
                      cursor: "help",
                      borderBottom: "1px dashed #667085",
                    }}
                  >
                    Valor actual
                  </Box>
                </Tooltip>
              </TableCell>
              <TableCell
                align="center"
                sx={{ color: "#14205B", fontWeight: 600, pr: "24px" }}
              >
                Acción
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: "36px" }}>
                  <CircularProgress size={30} />
                </TableCell>
              </TableRow>
            ) : inversionistas.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  align="center"
                  sx={{ py: "36px", color: "#667085" }}
                >
                  No hay inversionistas registrados para este nemónico.
                </TableCell>
              </TableRow>
            ) : (
              inversionistas.map((inversionista) => (
                <TableRow
                  key={`${inversionista.codCliente}-${inversionista.codInversion}`}
                  sx={{
                    height: "62px",
                    "&:hover": { backgroundColor: "#F9FAFB" },
                  }}
                >
                  <TableCell
                    sx={{ color: "#344054", fontWeight: 600, pl: "24px" }}
                  >
                    {inversionista.nombreInversionista || "Sin nombre"}
                  </TableCell>
                  <TableCell align="center" sx={{ color: "#475467" }}>
                    {inversionista.cantidadValores ?? "-"}
                  </TableCell>
                  <TableCell align="right" sx={{ color: "#344054" }}>
                    {formatMontoConSimbolo(inversionista.valorNominal, moneda)}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ color: "#14205B", fontWeight: 600 }}
                  >
                    {formatMontoConSimbolo(
                      inversionista.valorActual ?? inversionista.valorNominal,
                      moneda,
                    )}
                  </TableCell>
                  <TableCell align="center" sx={{ pr: "24px" }}>
                    <Tooltip title="Gestionar pagos" arrow>
                      <IconButton
                        size="small"
                        onClick={() =>
                          setInversionistaSeleccionado(inversionista)
                        }
                        sx={{
                          color: "#1164E7",
                          "&:hover": { backgroundColor: "#EBF3FF" },
                        }}
                      >
                        <ReceiptEditIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <OperacionesPagoModal
        nemonico={inversionistaSeleccionado ? nemonico : null}
        inversionista={inversionistaSeleccionado?.nombreInversionista ?? null}
        codCliente={inversionistaSeleccionado?.codCliente ?? null}
        onSelectCupones={onSelectCupones}
        onClose={() => setInversionistaSeleccionado(null)}
      />
    </Box>
  );
};
