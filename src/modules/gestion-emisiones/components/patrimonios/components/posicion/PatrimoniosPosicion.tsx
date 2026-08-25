"use client";

import { Box, CircularProgress, Typography } from "@mui/material";
import { AccountBalanceIcon } from "@global/icons/AccountBalanceIcon";
import {
  PatrimonioOption,
  PatrimonioEmisionResponse,
} from "modules/gestion-emisiones/types/patrimonioPosicion.types";
import { PatrimonioSearch } from "./PatrimonioSearch";
import { PatrimonioMetricas } from "./PatrimonioMetricas";
import { PatrimonioEmisionesTable } from "./PatrimonioEmisionesTable";

interface Props {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  selectedPatrimonio: PatrimonioOption | null;
  options: PatrimonioOption[];
  emisiones: PatrimonioEmisionResponse[];
  currency: "PEN" | "USD";
  setCurrency: (currency: "PEN" | "USD") => void;
  esta01Filter?: "" | "1" | "0";
  setEsta01Filter?: (val: "" | "1" | "0") => void;
  isSearching: boolean;
  isEmisionesLoading: boolean;
  handleSelect: (value: string) => void;
}

export const PatrimoniosPosicion = ({
  searchTerm,
  setSearchTerm,
  selectedPatrimonio,
  options,
  emisiones,
  currency,
  setCurrency,
  esta01Filter,
  setEsta01Filter,
  isSearching,
  isEmisionesLoading,
  handleSelect,
}: Props) => (
  <Box sx={{ mt: "12px" }}>
    <PatrimonioSearch
      searchTerm={searchTerm}
      selectedPatrimonio={selectedPatrimonio}
      options={options}
      isSearching={isSearching}
      onSearch={setSearchTerm}
      onSelect={handleSelect}
    />
    {!selectedPatrimonio ? (
      <Box
        sx={{
          minHeight: "350px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "20px",
          textAlign: "center",
          py: "48px",
        }}
      >
        <Box
          sx={{
            width: "64px",
            height: "64px",
            borderRadius: "16px",
            backgroundColor: "#EBF3FF",
            display: "grid",
            placeItems: "center",
          }}
        >
          <AccountBalanceIcon size={42} iconColor="#1164E7" />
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
            Selecciona un patrimonio
          </Typography>
          <Typography sx={{ color: "#667085", fontSize: "14px" }}>
            Elige un patrimonio para ver sus emisiones y su posición.
          </Typography>
        </Box>
      </Box>
    ) : isEmisionesLoading ? (
      <Box
        sx={{
          minHeight: "300px",
          display: "grid",
          placeItems: "center",
          gap: "12px",
        }}
      >
        <CircularProgress size={36} />
        <Typography sx={{ color: "#667085", fontSize: "14px" }}>
          Cargando emisiones del patrimonio...
        </Typography>
      </Box>
    ) : (
      <Box sx={{ mt: "24px" }}>
        <PatrimonioMetricas emisiones={emisiones} />
        <PatrimonioEmisionesTable
          emisiones={emisiones}
          isLoading={isEmisionesLoading}
          codigoPatrimonio={selectedPatrimonio.codsubg}
          currency={currency}
          onCurrencyChange={setCurrency}
          esta01Filter={esta01Filter}
          onEsta01FilterChange={setEsta01Filter}
        />
      </Box>
    )}
  </Box>
);
