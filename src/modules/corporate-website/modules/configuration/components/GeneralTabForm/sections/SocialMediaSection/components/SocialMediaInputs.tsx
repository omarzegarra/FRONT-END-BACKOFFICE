"use client";

import {
  Box,
  TextField,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { Controller } from "react-hook-form";
import type { SocialMediaSectionProps } from "../interfaces/SocialMediaSectionProps";

export function SocialMediaInputs({
  control,
  nameConfig,
}: SocialMediaSectionProps) {
  return (
    <Box display="flex" flexDirection="column" gap={2}>
      <Box>
        <Controller
          name={nameConfig.showFacebook}
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Checkbox
                  checked={!!field.value}
                  onChange={(e) => field.onChange(e.target.checked)}
                />
              }
              label="¿Mostrar Facebook?"
              sx={{ "& .MuiFormControlLabel-label": { color: "#374151", fontSize: "0.875rem" } }}
            />
          )}
        />
        <Controller
          name={nameConfig.facebookUrl}
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Link de facebook"
              placeholder="https://www.facebook.com/GrupoCoril"
              sx={{
                mt: 0.5,
                "& .MuiOutlinedInput-root": { borderRadius: "12px" },
              }}
            />
          )}
        />
      </Box>
      <Box>
        <Controller
          name={nameConfig.showInstagram}
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Checkbox
                  checked={!!field.value}
                  onChange={(e) => field.onChange(e.target.checked)}
                />
              }
              label="¿Mostrar Instagram?"
              sx={{ "& .MuiFormControlLabel-label": { color: "#374151", fontSize: "0.875rem" } }}
            />
          )}
        />
        <Controller
          name={nameConfig.instagramUrl}
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Link de Instagram"
              placeholder="https://www.instagram.com/grupocoril/"
              sx={{
                mt: 0.5,
                "& .MuiOutlinedInput-root": { borderRadius: "12px" },
              }}
            />
          )}
        />
      </Box>
      <Box>
        <Controller
          name={nameConfig.showLinkedin}
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Checkbox
                  checked={!!field.value}
                  onChange={(e) => field.onChange(e.target.checked)}
                />
              }
              label="¿Mostrar Linkedin?"
              sx={{ "& .MuiFormControlLabel-label": { color: "#374151", fontSize: "0.875rem" } }}
            />
          )}
        />
        <Controller
          name={nameConfig.linkedinUrl}
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Link de Linkedin"
              placeholder="https://www.linkedin.com/company/grupo-coril"
              sx={{
                mt: 0.5,
                "& .MuiOutlinedInput-root": { borderRadius: "12px" },
              }}
            />
          )}
        />
      </Box>
    </Box>
  );
}
