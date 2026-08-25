"use client";

import React from "react";
import { Box, Typography, IconButton, Paper } from "@mui/material";
import { Breadcrumb } from "modules/gestion-emisiones/shared/Breadcrumb";
import { CronogramaVersionSelector } from "modules/gestion-emisiones/shared/CronogramaVersionSelector";
import type { CronogramaVersion } from "modules/gestion-emisiones/types/cronograma.types";
import type { EmissionDetail } from "modules/gestion-emisiones/hooks/features/useEmissionDetail";
import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";

interface Props {
  investorId: string;
  investorName: string;
  nemonico: string;
  details: EmissionDetail;
  versiones: CronogramaVersion[];
  versionSeleccionada: number;
  onVersionChange: (version: number) => void;
  onBack: () => void;
}

export const InvestorEmissionDetail = ({
  investorId,
  investorName,
  nemonico,
  details,
  versiones,
  versionSeleccionada,
  onVersionChange,
  onBack,
}: Props) => {
  return (
    <Box sx={{ minHeight: "100vh" }}>
      {/* ── Cabecera con breadcrumb + título ── */}
      <Box
        sx={{
          backgroundColor: "white",
          borderBottom: "1px solid #E4E7EC",
          borderRadius: "10px",
          mb: "24px",
        }}
      >
        <Breadcrumb
          items={[
            {
              label: "Gestión de Emisiones",
              href: "/intranet/gestion-emisiones",
            },
            {
              label: "Inversionista",
              href: "/intranet/gestion-emisiones/inversionista",
            },
            {
              label: investorName,
              href: `/intranet/gestion-emisiones/inversionista/${investorId}`,
            },
            {
              label: nemonico,
              href: `/intranet/gestion-emisiones/inversionista/${investorId}`,
            },
            { label: "Detalle" },
          ]}
        />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: "24px",
            py: "16px",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <IconButton onClick={onBack} sx={{ color: "#14205B", p: 0 }}>
              <ArrowBackIcon />
            </IconButton>
            <Typography
              variant="h1"
              sx={{ fontSize: "28px", fontWeight: 700, color: "#14205B" }}
            >
              Detalle de emisión
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* ── Selector de versión del cronograma ── */}
      <CronogramaVersionSelector
        versiones={versiones}
        value={versionSeleccionada}
        onChange={onVersionChange}
      />

      {/* ── Tarjeta de Detalle de Emisión ── */}
      <Paper
        sx={{
          borderRadius: "10px",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.05)",
          border: "1px solid #E4E7EC",
          backgroundColor: "#FFFFFF",
          p: "32px 36px",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "28px 36px",
          }}
        >
          {/* Fila 1 */}
          <Box>
            <Typography
              sx={{
                color: "#14205B",
                fontWeight: 700,
                fontSize: "14px",
                mb: "6px",
              }}
            >
              Monto Emisión:
            </Typography>
            <Typography
              sx={{ color: "#344054", fontSize: "16px", fontWeight: 500 }}
            >
              {details.montoEmision}
            </Typography>
          </Box>
          <Box>
            <Typography
              sx={{
                color: "#14205B",
                fontWeight: 700,
                fontSize: "14px",
                mb: "6px",
              }}
            >
              Plazo:
            </Typography>
            <Typography
              sx={{ color: "#344054", fontSize: "16px", fontWeight: 500 }}
            >
              {details.plazo}
            </Typography>
          </Box>
          <Box>
            <Typography
              sx={{
                color: "#14205B",
                fontWeight: 700,
                fontSize: "14px",
                mb: "6px",
              }}
            >
              Valor Nominal:
            </Typography>
            <Typography
              sx={{ color: "#344054", fontSize: "16px", fontWeight: 500 }}
            >
              {details.valorNominal}
            </Typography>
          </Box>

          {/* Fila 2 */}
          <Box>
            <Typography
              sx={{
                color: "#14205B",
                fontWeight: 700,
                fontSize: "14px",
                mb: "6px",
              }}
            >
              Períodos:
            </Typography>
            <Typography
              sx={{ color: "#344054", fontSize: "16px", fontWeight: 500 }}
            >
              {details.periodos}
            </Typography>
          </Box>
          <Box>
            <Typography
              sx={{
                color: "#14205B",
                fontWeight: 700,
                fontSize: "14px",
                mb: "6px",
              }}
            >
              Moneda Emisión:
            </Typography>
            <Typography
              sx={{ color: "#344054", fontSize: "16px", fontWeight: 500 }}
            >
              {details.monedaEmision}
            </Typography>
          </Box>
          <Box>
            <Typography
              sx={{
                color: "#14205B",
                fontWeight: 700,
                fontSize: "14px",
                mb: "6px",
              }}
            >
              Cantidad Bonos:
            </Typography>
            <Typography
              sx={{ color: "#344054", fontSize: "16px", fontWeight: 500 }}
            >
              {details.cantidadBonos}
            </Typography>
          </Box>

          {/* Fila 3 */}
          <Box>
            <Typography
              sx={{
                color: "#14205B",
                fontWeight: 700,
                fontSize: "14px",
                mb: "6px",
              }}
            >
              Tasa efectiva Anual (TEA):
            </Typography>
            <Typography
              sx={{ color: "#344054", fontSize: "16px", fontWeight: 500 }}
            >
              {details.tasaTea}
            </Typography>
          </Box>
          <Box>
            <Typography
              sx={{
                color: "#14205B",
                fontWeight: 700,
                fontSize: "14px",
                mb: "6px",
              }}
            >
              Fecha de inicio:
            </Typography>
            <Typography
              sx={{ color: "#344054", fontSize: "16px", fontWeight: 500 }}
            >
              {details.fechaInicio}
            </Typography>
          </Box>
          <Box>
            <Typography
              sx={{
                color: "#14205B",
                fontWeight: 700,
                fontSize: "14px",
                mb: "6px",
              }}
            >
              Fecha de generación:
            </Typography>
            <Typography
              sx={{ color: "#344054", fontSize: "16px", fontWeight: 500 }}
            >
              {details.fechaGeneracion}
            </Typography>
          </Box>

          {/* Fila 4 */}
          <Box>
            <Typography
              sx={{
                color: "#14205B",
                fontWeight: 700,
                fontSize: "14px",
                mb: "6px",
              }}
            >
              Fecha de Fin:
            </Typography>
            <Typography
              sx={{ color: "#344054", fontSize: "16px", fontWeight: 500 }}
            >
              {details.fechaFin}
            </Typography>
          </Box>
          <Box>
            <Typography
              sx={{
                color: "#14205B",
                fontWeight: 700,
                fontSize: "14px",
                mb: "6px",
              }}
            >
              Periodicidad:
            </Typography>
            <Typography
              sx={{ color: "#344054", fontSize: "16px", fontWeight: 500 }}
            >
              {details.periodicidad}
            </Typography>
          </Box>
          <Box />
        </Box>
      </Paper>
    </Box>
  );
};
