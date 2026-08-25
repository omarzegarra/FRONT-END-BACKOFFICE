import React, { useMemo } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import { MetricCard } from "./MetricCard";
import { ResultsTable } from "./ResultsTable";
import { InversionistasPosicion } from "modules/gestion-emisiones/types/inversionistasPosicion.types";
import { InversionInversiones } from "modules/gestion-emisiones/types/inversionesInversionistas.types";

interface ResultsDashboardProps {
  selectedInvestor: InversionistasPosicion;
  formatCurrency: (amount: number) => string;
  investments?: InversionInversiones[];
  isInvestmentsLoading?: boolean;
}

export const ResultsDashboard = ({
  selectedInvestor,
  formatCurrency,
  investments = [],
  isInvestmentsLoading = false,
}: ResultsDashboardProps) => {
  const [activeTab, setActiveTab] = React.useState(0);

  const totalValorNominal = useMemo(
    () => investments.reduce((sum, inv) => sum + (inv.valorNominal ?? 0), 0),
    [investments],
  );

  const cantidadFuturaTotal = useMemo(
    () => investments.reduce((sum, inv) => sum + (inv.valorFuturo ?? 0), 0),
    [investments],
  );

  const valorActualTotal = useMemo(
    () => investments.reduce((sum, inv) => sum + (inv.valorActual ?? 0), 0),
    [investments],
  );

  return (
    <Box sx={{ mt: "24px" }}>
      {activeTab === 0 ? (
        <Box sx={{ display: "flex", gap: "16px", mb: "24px" }}>
          <MetricCard
            label="Posición General"
            value={formatCurrency(totalValorNominal)}
            tooltip="Suma del valor nominal de todas las inversiones activas"
          />
          <MetricCard
            label="Valor futuro"
            value={formatCurrency(cantidadFuturaTotal)}
            tooltip="Valor nominal más todos los intereses de los cronogramas válidos"
          />
          <MetricCard
            label="Valor Actual"
            value={formatCurrency(valorActualTotal)}
            tooltip="Valor actual del portafolio (equivale al valor nominal mientras no haya amortizaciones)"
          />
        </Box>
      ) : (
        <Box sx={{ display: "flex", gap: "16px", mb: "24px" }}>
          <MetricCard
            label="VALOR NOMINAL"
            value={formatCurrency(totalValorNominal)}
            tooltip="Suma del valor nominal de todas las inversiones activas"
          />
          <MetricCard
            label="VALOR FUTURO"
            value={formatCurrency(cantidadFuturaTotal)}
            tooltip="Suma del valor futuro de todas las inversiones activas"
          />
        </Box>
      )}

      <Box
        sx={{
          borderBottom: "1px solid #F2F4F7",
          px: "4px",
          mb: "16px",
        }}
      >
        <Tabs
          value={activeTab}
          onChange={(_, v) => setActiveTab(v)}
          TabIndicatorProps={{
            style: { backgroundColor: "#1164E7", height: "2px" },
          }}
          sx={{
            minHeight: "48px",
            "& .MuiTab-root": {
              fontSize: "14px",
              fontWeight: 500,
              color: "#667085",
              textTransform: "none",
              minHeight: "48px",
              px: "20px",
            },
            "& .Mui-selected": {
              color: "#1164E7 !important",
              fontWeight: 600,
            },
          }}
        >
          <Tab label="Emisiones" />
          <Tab label="Cronograma consolidado" />
        </Tabs>
      </Box>

      {activeTab === 0 && (
        <ResultsTable
          selectedInvestor={selectedInvestor}
          formatCurrency={formatCurrency}
          investments={investments}
          isInvestmentsLoading={isInvestmentsLoading}
          readonlyCronograma
        />
      )}

      {activeTab === 1 && (
        <ResultsTable
          selectedInvestor={selectedInvestor}
          formatCurrency={formatCurrency}
          investments={investments}
          isInvestmentsLoading={isInvestmentsLoading}
          variant="cronograma"
        />
      )}
    </Box>
  );
};
