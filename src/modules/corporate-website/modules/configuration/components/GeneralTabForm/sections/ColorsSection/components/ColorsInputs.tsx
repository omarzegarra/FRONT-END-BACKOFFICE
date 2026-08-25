"use client";

import { Box, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import { ColorPicker } from "modules/corporate-website/shared/ColorPicker";
import type { ColorsSectionProps } from "../interfaces/ColorsSectionProps";

const LABEL_CLASS = "text-sm font-medium text-slate-700 mb-1 ml-1";

export function ColorsInputs({ control, nameConfig }: ColorsSectionProps) {
  return (
    <Box display="flex" gap={2} flexWrap="wrap">
      <Box flex="1" minWidth={200}>
        <Typography className={LABEL_CLASS}>Color primario</Typography>
        <Controller
          name={nameConfig.primaryColor}
          control={control}
          render={({ field }) => (
            <ColorPicker
              {...field}
              fullWidth
              placeholder="#D71344"
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>
      <Box flex="1" minWidth={200}>
        <Typography className={LABEL_CLASS}>Color secundario</Typography>
        <Controller
          name={nameConfig.secondaryColor}
          control={control}
          render={({ field }) => (
            <ColorPicker
              {...field}
              fullWidth
              placeholder="#D71344"
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>
    </Box>
  );
}
