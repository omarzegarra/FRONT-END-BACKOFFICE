"use client";

import {
  Box,
  ButtonBase,
  Typography,
  type SxProps,
  type Theme,
} from "@mui/material";

export interface FilterPillOption<T extends string = string> {
  label: string;
  value: T;
}

interface FilterPillsProps<T extends string> {
  label?: string;
  options: FilterPillOption<T>[];
  value: T;
  onChange: (value: T) => void;
  sx?: SxProps<Theme>;
}

export const FilterPills = <T extends string>({
  label,
  options,
  value,
  onChange,
  sx,
}: FilterPillsProps<T>) => (
  <Box sx={{ display: "flex", gap: "8px", alignItems: "center", ...sx }}>
    {label ? (
      <Typography sx={{ fontSize: "13px", fontWeight: 500, color: "#667085" }}>
        {label}
      </Typography>
    ) : null}
    {options.map((option) => {
      const isActive = value === option.value;
      return (
        <ButtonBase
          key={option.value}
          onClick={() => onChange(option.value)}
          sx={{
            px: "12px",
            py: "4px",
            borderRadius: "12px",
            fontSize: "12px",
            fontWeight: 500,
            transition: "all 0.2s ease",
            backgroundColor: isActive ? "#1164E7" : "#F2F4F7",
            color: isActive ? "white" : "#667085",
            "&:hover": {
              backgroundColor: isActive ? "#1164E7" : "#E4E7EC",
            },
          }}
        >
          {option.label}
        </ButtonBase>
      );
    })}
  </Box>
);
