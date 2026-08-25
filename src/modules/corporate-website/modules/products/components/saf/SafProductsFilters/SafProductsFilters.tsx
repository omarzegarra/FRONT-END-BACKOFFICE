"use client";

import { useState, useEffect } from "react";
import { Box, TextField, MenuItem, Button } from "@mui/material";
import { UploadTrayIcon } from "@global/icons";
import { getSegempVariables } from "modules/corporate-website/services/segemp-variables.service";
import type { SegempVariable } from "modules/corporate-website/services/segemp-variables.service";
import { PRODUCT_COMPANY_SEGEMP_CODEMP } from "modules/corporate-website/modules/products/constants";

interface SafProductsFiltersProps {
  onSearch?: (filters: any) => void;
  onDocumentBulkUpload?: () => void;
  filters: { fondo: string; tipo: string };
  onFilterChange: (filters: any) => void;
  companySlug?: string;
}

const SELECT_SX = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "white",
    height: "56px",
    "& fieldset": { borderRadius: "12px", borderColor: "#E2E8F0" },
  },
  "& .MuiInputLabel-root": {
    color: "#64748B",
    fontSize: "14px",
    fontWeight: 500,
    transform: "translate(14px, 18px) scale(1)",
    "&.Mui-focused, &.MuiInputLabel-shrink": {
      transform: "translate(14px, -9px) scale(0.75)",
    },
  },
};

export const SafProductsFilters = ({
  onSearch,
  onDocumentBulkUpload,
  filters,
  onFilterChange,
  companySlug,
}: SafProductsFiltersProps) => {
  const [fondoOptions, setFondoOptions] = useState<SegempVariable[]>([]);
  const [tipoOptions, setTipoOptions] = useState<SegempVariable[]>([]);

  useEffect(() => {
    if (!companySlug) return;
    const codemp = PRODUCT_COMPANY_SEGEMP_CODEMP[companySlug];
    if (!codemp) return;
    getSegempVariables(codemp, 1).then(setFondoOptions).catch(() => setFondoOptions([]));
  }, [companySlug]);

  useEffect(() => {
    if (!companySlug) return;
    const codemp = PRODUCT_COMPANY_SEGEMP_CODEMP[companySlug];
    if (!codemp) return;

    if (filters.fondo === "Todos") {
      setTipoOptions([]);
      return;
    }

    const selectedFondo = fondoOptions.find((o) => o.codigoTabla === filters.fondo);
    if (!selectedFondo) {
      setTipoOptions([]);
      return;
    }

    const tipoDigide = selectedFondo.descripcionCorta === "FI" ? 2
      : selectedFondo.descripcionCorta === "FM" ? 3
      : null;

    if (tipoDigide === null) {
      setTipoOptions([]);
      return;
    }

    getSegempVariables(codemp, tipoDigide).then(setTipoOptions).catch(() => setTipoOptions([]));
  }, [filters.fondo, fondoOptions, companySlug]);

  const handleFondoChange = (value: string) => {
    onFilterChange({ fondo: value, tipo: "Todos" });
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        width: "100%",
        flexWrap: "wrap",
      }}
    >
      {fondoOptions.length > 0 && (
        <TextField
          select
          label="Fondo"
          value={filters.fondo}
          onChange={(e) => handleFondoChange(e.target.value)}
          sx={{ ...SELECT_SX, flex: 1, minWidth: "200px" }}
        >
          <MenuItem value="Todos">Todos</MenuItem>
          {fondoOptions.map((opt) => (
            <MenuItem key={opt.codigoTabla} value={opt.codigoTabla}>
              {opt.descripcionLarga}
            </MenuItem>
          ))}
        </TextField>
      )}

      {fondoOptions.length > 0 && (
        <TextField
          select
          label="Tipo"
          value={filters.tipo}
          onChange={(e) => onFilterChange({ tipo: e.target.value })}
          disabled={filters.fondo === "Todos"}
          sx={{ ...SELECT_SX, flex: 1, minWidth: "200px" }}
        >
          <MenuItem value="Todos">Todos</MenuItem>
          {tipoOptions.map((opt) => (
            <MenuItem key={opt.codigoTabla} value={opt.codigoTabla}>
              {opt.descripcionLarga}
            </MenuItem>
          ))}
        </TextField>
      )}

      <Button
        variant="contained"
        onClick={() => onSearch?.({})}
        sx={{
          height: "56px",
          borderRadius: "12px",
          px: 8,
          textTransform: "none",
          fontWeight: 600,
          backgroundColor: "#2563EB",
          "&:hover": { backgroundColor: "#1D4ED8" },
          boxShadow: "none",
        }}
      >
        Buscar
      </Button>

      {onDocumentBulkUpload && (
        <Button
          variant="outlined"
          onClick={onDocumentBulkUpload}
          startIcon={<UploadTrayIcon sx={{ fontSize: 20 }} />}
          sx={{
            height: "56px",
            borderRadius: "12px",
            px: 3,
            textTransform: "none",
            fontWeight: 600,
            color: "#2563EB",
            borderColor: "#2563EB",
            "&:hover": { borderColor: "#1D4ED8", backgroundColor: "rgba(37, 99, 235, 0.04)" },
          }}
        >
          Carga masiva de documentos
        </Button>
      )}
    </Box>
  );
};
