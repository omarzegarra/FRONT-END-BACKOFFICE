"use client";
import React from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import { ProfilePlaceholderIcon } from "@global/icons/ProfilePlaceholderIcon";
import { InversionistasPosicion } from "modules/gestion-emisiones/types/inversionistasPosicion.types";
import { InversionInversiones } from "modules/gestion-emisiones/types/inversionesInversionistas.types";
import { InvestorSearch } from "./InvestorSearch";
import { ResultsDashboard } from "./ResultsDashboard";

interface Props {
  currency: "PEN" | "USD";
  setCurrency: (val: "PEN" | "USD") => void;
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  esta01Filter: "" | "1" | "0";
  setEsta01Filter: (val: "" | "1" | "0") => void;
  selectedInvestor: InversionistasPosicion | null;
  filteredInvestors: InversionistasPosicion[];
  handleSelectInvestor: (investor: InversionistasPosicion) => void;
  handleClear: () => void;
  investments: InversionInversiones[];
  isLoading?: boolean;
  isSearchingInvestors?: boolean;
  isInvestmentsLoading?: boolean;
}

export const PosicionInversionista = ({
  currency,
  setCurrency,
  searchTerm,
  setSearchTerm,
  selectedInvestor,
  filteredInvestors,
  handleSelectInvestor,
  handleClear,
  investments,
  esta01Filter,
  setEsta01Filter,
  isLoading = false,
  isSearchingInvestors = false,
  isInvestmentsLoading = false,
}: Props) => {
  const formatCurrency = (amount: number) => {
    const symbol = currency === "USD" ? "$" : "S/";
    return `${symbol} ${amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <Box sx={{ mt: "12px" }}>
      <InvestorSearch
        currency={currency}
        setCurrency={setCurrency}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        isSearching={isSearchingInvestors}
        selectedInvestor={selectedInvestor}
        filteredInvestors={filteredInvestors}
        handleSelectInvestor={handleSelectInvestor}
        handleClear={handleClear}
        formatCurrency={formatCurrency}
        esta01Filter={esta01Filter}
        setEsta01Filter={setEsta01Filter}
      />
      {isLoading ? (
        <Box
          sx={{
            minHeight: "350px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            py: "48px",
          }}
        >
          <CircularProgress size={40} sx={{ color: "#1164E7" }} />
          <Typography sx={{ color: "#667085", fontSize: "14px" }}>
            Cargando inversionistas...
          </Typography>
        </Box>
      ) : !selectedInvestor ? (
        <Box
          sx={{
            minHeight: "350px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: "20px",
            py: "48px",
          }}
        >
          <Box
            sx={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              backgroundColor: "#EBF3FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ProfilePlaceholderIcon sx={{ fontSize: 48, color: "#1164E7" }} />
          </Box>
          <Box>
            <Typography
              sx={{
                color: "#14205B",
                fontWeight: 700,
                fontSize: "20px",
                mb: "6px",
              }}
            >
              Selecciona un inversionista
            </Typography>
            <Typography sx={{ color: "#667085", fontSize: "14px" }}>
              Elige un inversionista para ver su posición
            </Typography>
          </Box>
        </Box>
      ) : (
        <ResultsDashboard
          selectedInvestor={selectedInvestor}
          formatCurrency={formatCurrency}
          investments={investments}
          isInvestmentsLoading={isInvestmentsLoading}
        />
      )}
    </Box>
  );
};
