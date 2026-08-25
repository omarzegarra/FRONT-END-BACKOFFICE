"use client";

import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import { useEmissionDetail } from "modules/gestion-emisiones/hooks/features/useEmissionDetail";
import { InvestorEmissionDetail } from "../components/InvestorEmissionDetail";

interface Props {
  investorId: string;
  mnemonic: string;
}

export const InvestorEmissionDetailContainer = ({
  investorId,
  mnemonic,
}: Props) => {
  const {
    emision,
    details,
    investorName,
    versionesDisponibles,
    versionSeleccionada,
    setVersionSeleccionada,
    isLoading,
    handleBack,
  } = useEmissionDetail(investorId, mnemonic);

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "400px",
          gap: "16px",
        }}
      >
        <CircularProgress size={32} sx={{ color: "#1164E7" }} />
        <Typography sx={{ color: "#667085", fontSize: "14px" }}>
          Cargando detalle de emisión...
        </Typography>
      </Box>
    );
  }

  if (!emision || !details) {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "400px",
        }}
      >
        <Typography sx={{ color: "#667085", fontSize: "14px" }}>
          No se encontró información para la emisión <strong>{mnemonic}</strong>
          .
        </Typography>
      </Box>
    );
  }

  return (
    <InvestorEmissionDetail
      investorId={investorId}
      investorName={investorName}
      nemonico={mnemonic}
      details={details}
      versiones={versionesDisponibles}
      versionSeleccionada={versionSeleccionada}
      onVersionChange={setVersionSeleccionada}
      onBack={handleBack}
    />
  );
};
