import { Box, TextField, Typography, FormControlLabel, Checkbox } from "@mui/material";
import { Controller } from "react-hook-form";
import type { SocialSeoSectionProps } from "../interfaces/SocialSeoSectionProps";

const LABEL_CLASS = "text-sm font-medium text-slate-700 mb-1 ml-1";

export function SocialSeoInputs({
  control,
  nameConfig,
}: SocialSeoSectionProps) {
  return (
    <Box className="flex flex-col gap-6">
      <Box sx={{ ml: 1 }}>
        <Controller
          name={nameConfig.allowIndexing}
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Checkbox
                  {...field}
                  checked={!!field.value}
                  onChange={(e) => field.onChange(e.target.checked)}
                />
              }
              label={
                <Typography sx={{ fontSize: "0.875rem", fontWeight: 500, color: "#334155" }}>
                  ¿Permitir Indexación en motores de búsqueda?
                </Typography>
              }
            />
          )}
        />
      </Box>
      <Box>
        <Typography className={LABEL_CLASS}>Titulo</Typography>
        <Controller
          name={nameConfig.seoTitle}
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              placeholder="Grupo Coril"
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>
      <Box>
        <Typography className={LABEL_CLASS}>Descripción</Typography>
        <Controller
          name={nameConfig.seoDescription}
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              size="medium"
              multiline
              rows={2}
              placeholder="Grupo Coril | Inversiones y soluciones financieras"
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>
    </Box>
  );
}
