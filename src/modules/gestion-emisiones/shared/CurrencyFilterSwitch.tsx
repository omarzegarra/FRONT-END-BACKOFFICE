"use client";

import { Box, ButtonBase } from "@mui/material";
import type { MonedaFilter } from "modules/gestion-emisiones/utils/emisiones.utils";

interface CurrencyFilterSwitchProps {
  value: MonedaFilter;
  onChange: (value: MonedaFilter) => void;
}

const OPTIONS: MonedaFilter[] = ["PEN", "USD"];

export const CurrencyFilterSwitch = ({
  value,
  onChange,
}: CurrencyFilterSwitchProps) => (
  <Box
    sx={{
      display: "flex",
      backgroundColor: "#F2F4F7",
      borderRadius: "20px",
      p: "4px",
      gap: "4px",
    }}
  >
    {OPTIONS.map((option) => (
      <ButtonBase
        key={option}
        onClick={() => onChange(option)}
        sx={{
          px: "16px",
          py: "6px",
          borderRadius: "16px",
          fontSize: "14px",
          fontWeight: 600,
          transition: "all 0.2s ease",
          backgroundColor: value === option ? "#1164E7" : "transparent",
          color: value === option ? "white" : "#667085",
          "&:hover": {
            backgroundColor: value === option ? "#1164E7" : "#E4E7EC",
          },
        }}
      >
        {option}
      </ButtonBase>
    ))}
  </Box>
);
