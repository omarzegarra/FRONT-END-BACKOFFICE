"use client";

import { Box, Card, CardContent, Typography, FormControl } from "@mui/material";
import { SearchableSelect } from "../../../shared/SearchableSelect";
import { CurrencyFilterSwitch } from "../../../shared/CurrencyFilterSwitch";
import { FilterPills } from "../../../shared/FilterPills";
import {
  ESTADO_FILTER_OPTIONS,
  type EstadoFilter,
} from "modules/gestion-emisiones/hooks/features/useDashboard";
import type { MonedaFilter } from "modules/gestion-emisiones/utils/emisiones.utils";

interface Patrimonio {
  value: string;
  label: string;
}

interface EmisionesSelectorCardProps {
  patrimonios: Patrimonio[];
  selectedPatrimonio: string;
  onSelect: (value: string) => void;
  onSearch?: (query: string) => void;
  isLoading?: boolean;
  children?: React.ReactNode;
  title: string;
  monedaFilter?: MonedaFilter;
  onMonedaFilterChange?: (moneda: MonedaFilter) => void;
  estadoFilter?: EstadoFilter;
  onEstadoFilterChange?: (estado: EstadoFilter) => void;
}

export const EmisionesSelectorCard = ({
  patrimonios,
  selectedPatrimonio,
  onSelect,
  onSearch,
  isLoading,
  children,
  title,
  monedaFilter,
  onMonedaFilterChange,
  estadoFilter,
  onEstadoFilterChange,
}: EmisionesSelectorCardProps) => {
  return (
    <Card
      sx={{
        borderRadius: "10px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.05)",
        border: "none",
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
        mb: "24px",
      }}
    >
      {children && (
        <Box
          sx={{
            backgroundColor: "white",
          }}
        >
          {children}
        </Box>
      )}

      <CardContent
        sx={{
          p: "16px 20px 24px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: "8px",
          }}
        >
          <Box>
            <Typography
              variant="h3"
              sx={{
                color: "#14205B",
                fontWeight: 700,
                fontSize: "32px",
              }}
            >
              {title}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#667085",
                fontSize: "18px",
                mt: "4px",
              }}
            >
              Selecciona un patrimonio para ver y registrar sus emisiones
            </Typography>
          </Box>

          {monedaFilter && onMonedaFilterChange ? (
            <CurrencyFilterSwitch
              value={monedaFilter}
              onChange={onMonedaFilterChange}
            />
          ) : null}
        </Box>

        {estadoFilter && onEstadoFilterChange ? (
          <FilterPills
            label="Estado:"
            options={ESTADO_FILTER_OPTIONS}
            value={estadoFilter}
            onChange={onEstadoFilterChange}
            sx={{ mt: "12px", mb: "20px" }}
          />
        ) : null}

        <Box sx={{ maxWidth: "100%" }}>
          <Typography
            sx={{
              mb: "8px",
              fontSize: "14px",
              color: "#667085",
              fontWeight: 500,
            }}
          >
            Seleccione un patrimonio
          </Typography>
          <FormControl fullWidth>
            <SearchableSelect
              options={patrimonios}
              value={selectedPatrimonio}
              onChange={onSelect}
              onSearch={onSearch}
              placeholder="Busca o selecciona un patrimonio"
              isLoading={isLoading}
              loadingText="Cargando patrimonios..."
            />
          </FormControl>
        </Box>
      </CardContent>
    </Card>
  );
};
