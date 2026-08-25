"use client";

import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import { useInvestorCronograma } from "modules/gestion-emisiones/hooks/features/useInvestorCronograma";
import { InvestorCronograma } from "../components/InvestorCronograma";
import { useInversionistasPosicionQuery } from "modules/gestion-emisiones/hooks/queries/useInversionistasPosicionQuery";

interface Props {
  investorId: string;
  mnemonic: string;
}

export const InvestorCronogramaContainer = ({
  investorId,
  mnemonic,
}: Props) => {
  const {
    emision,
    periods,
    periodsOriginal,
    versiones,
    participacionValida,
    cantidadValoresInversionista,
    isLoading,
    isRegisteringPago,
    handleRegisterPayment,
    usuario,
    moneda,
    monedaComision,
    handleBack,
  } = useInvestorCronograma(investorId, mnemonic);

  const { data: investors = [] } = useInversionistasPosicionQuery("", "1");
  const investorName =
    investors.find((i) => i.id === investorId)?.name ?? investorId;

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "40vh",
          gap: "16px",
        }}
      >
        <CircularProgress size={32} sx={{ color: "#1164E7" }} />
        <Typography sx={{ color: "#667085", fontSize: "14px" }}>
          Cargando cronograma...
        </Typography>
      </Box>
    );
  }

  if (!emision) {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "40vh",
        }}
      >
        <Typography sx={{ color: "#667085", fontSize: "14px" }}>
          No se encontró información para la emisión <strong>{mnemonic}</strong>
          .
        </Typography>
      </Box>
    );
  }

  if (!participacionValida) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
        <Typography sx={{ color: "#667085", fontSize: "14px" }}>
          No se pudo determinar la participaciÃ³n del inversionista en esta
          emisiÃ³n.
        </Typography>
      </Box>
    );
  }

  return (
    <InvestorCronograma
      investorId={investorId}
      investorName={investorName}
      nemonico={emision.nemonico}
      emisionLabel={`${emision.nemonico}`}
      periods={periods}
      periodsOriginal={periodsOriginal}
      versiones={versiones}
      cantidadValoresInversionista={cantidadValoresInversionista}
      flagReprogramado={emision.flagReprogramado}
      moneda={moneda}
      monedaComision={monedaComision}
      usuario={usuario}
      emisionEstado={emision.estado}
      onRegisterPayment={handleRegisterPayment}
      isRegisteringPago={isRegisteringPago}
      onBack={handleBack}
    />
  );
};
