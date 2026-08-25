"use client";

import {
  Box,
  Button,
  Divider,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import { FilterPills, FilterPillOption } from "./FilterPills";
import { CurrencyFilterSwitch } from "./CurrencyFilterSwitch";
import type { MonedaFilter } from "modules/gestion-emisiones/utils/emisiones.utils";

/** Solo dos opciones de ordenamiento: por fecha de emisión */
export type SortOption = "emission_desc" | "emission_asc";

export interface EmisionesFilterBarState {
  sortBy: SortOption;
  tipoInstrumento: string;
  estado?: string;
  moneda?: MonedaFilter;
}

interface Props {
  filters: EmisionesFilterBarState;
  onFilterChange: (newFilters: Partial<EmisionesFilterBarState>) => void;
  instrumentOptions?: string[];
  showEstadoFilter?: boolean;
  showMonedaFilter?: boolean;
  estadoOptions?: FilterPillOption[];
  onClearFilters?: () => void;
  hasActiveFilters?: boolean;
}

export const DEFAULT_ESTADO_OPTIONS: FilterPillOption[] = [
  { label: "Todos", value: "todo" },
  { label: "Vigente", value: "vigente" },
  { label: "Pendiente", value: "pendiente" },
  { label: "Rechazado", value: "rechazado" },
];

/** Estilos del Select que replican exactamente el CustomSelectForms del sistema */
const selectSx = {
  height: "42px",
  width: "100%",
  backgroundColor: "white",
  borderRadius: "10px",
  fontSize: "14px",
  fontWeight: 400,
  "& .MuiSelect-select": {
    paddingTop: "12px",
    paddingBottom: "12px",
    paddingLeft: "15px",
    color: "blue.400",
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "blue.400",
    borderWidth: "1px",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    border: "1px solid",
    borderColor: "blue.200",
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "blue.400",
  },
} as const;

const menuPropsSx = {
  PaperProps: {
    sx: {
      mt: 1,
      border: "1px solid",
      borderColor: "blue.200",
      borderRadius: "10px",
    },
  },
  MenuListProps: {
    sx: { padding: "0px", maxHeight: "200px" },
  },
};

const menuItemSx = {
  color: "blue.400",
  "&:hover": { backgroundColor: "skyblue.400" },
  fontWeight: 400,
  fontSize: "14px",
  paddingY: "10px",
} as const;

export const EmisionesTableFilterBar = ({
  filters,
  onFilterChange,
  instrumentOptions = ["Todos los instrumentos"],
  showEstadoFilter = false,
  showMonedaFilter = false,
  estadoOptions = DEFAULT_ESTADO_OPTIONS,
  onClearFilters,
  hasActiveFilters = false,
}: Props) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "16px",
        mb: "20px",
        p: "16px 20px",
        backgroundColor: "#FFFFFF",
        borderRadius: "10px",
        border: "1px solid",
        borderColor: "blue.100",
        boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.04)",
      }}
    >
      {/* ── Ordenar por fecha de emisión ── */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          minWidth: "240px",
        }}
      >
        <Typography
          variant="primaryLabel"
          sx={{ fontSize: "12px", fontWeight: 600, color: "blue.500" }}
        >
          Ordenar por
        </Typography>
        <Select
          value={filters.sortBy ?? "emission_desc"}
          onChange={(e) =>
            onFilterChange({ sortBy: e.target.value as SortOption })
          }
          displayEmpty
          MenuProps={menuPropsSx}
          sx={selectSx}
        >
          <MenuItem value="emission_desc" sx={menuItemSx}>
            Fecha de emisión (Más reciente primero)
          </MenuItem>
          <MenuItem value="emission_asc" sx={menuItemSx}>
            Fecha de emisión (Más antigua primero)
          </MenuItem>
        </Select>
      </Box>

      {/* ── Tipo de instrumento ── */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          minWidth: "210px",
        }}
      >
        <Typography
          variant="primaryLabel"
          sx={{ fontSize: "12px", fontWeight: 600, color: "blue.500" }}
        >
          Tipo de instrumento
        </Typography>
        <Select
          value={filters.tipoInstrumento ?? "Todos los instrumentos"}
          onChange={(e) => onFilterChange({ tipoInstrumento: e.target.value })}
          displayEmpty
          MenuProps={menuPropsSx}
          sx={selectSx}
        >
          {instrumentOptions.map((inst) => (
            <MenuItem key={inst} value={inst} sx={menuItemSx}>
              {inst}
            </MenuItem>
          ))}
        </Select>
      </Box>

      {/* ── Estado (pills) ── */}
      {showEstadoFilter && filters.estado !== undefined ? (
        <>
          <Divider
            orientation="vertical"
            flexItem
            sx={{
              mx: "4px",
              borderColor: "blue.100",
              alignSelf: "center",
              height: "32px",
            }}
          />
          <Box sx={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <Typography
              variant="primaryLabel"
              sx={{ fontSize: "12px", fontWeight: 600, color: "blue.500" }}
            >
              Estado
            </Typography>
            <FilterPills
              options={estadoOptions}
              value={filters.estado}
              onChange={(st) => onFilterChange({ estado: st })}
            />
          </Box>
        </>
      ) : null}

      {/* ── Spacer ── */}
      <Box sx={{ flex: 1 }} />

      {onClearFilters ? (
        <Button
          variant="text"
          size="small"
          onClick={onClearFilters}
          disabled={!hasActiveFilters}
          sx={{
            alignSelf: "flex-end",
            minWidth: "auto",
            mb: "1px",
            color: "blue.400",
            fontSize: "13px",
            fontWeight: 600,
            textTransform: "none",
            "&.Mui-disabled": { color: "#98A2B3" },
          }}
        >
          ↺ Limpiar filtros
        </Button>
      ) : null}

      {/* ── Moneda PEN / USD ── */}
      {showMonedaFilter && filters.moneda !== undefined ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "4px",
            alignItems: "flex-end",
          }}
        >
          <Typography
            variant="primaryLabel"
            sx={{ fontSize: "12px", fontWeight: 600, color: "blue.500" }}
          >
            Moneda
          </Typography>
          <CurrencyFilterSwitch
            value={filters.moneda}
            onChange={(m) => onFilterChange({ moneda: m })}
          />
        </Box>
      ) : null}
    </Box>
  );
};
