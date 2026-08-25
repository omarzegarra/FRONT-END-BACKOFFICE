"use client";

import { Box, FormControlLabel, Checkbox } from "@mui/material";
import { Controller } from "react-hook-form";
import type { LanguagesSectionProps } from "../interfaces/LanguagesSectionProps";

export function LanguagesInputs({
  control,
  nameConfig,
}: LanguagesSectionProps) {
  return (
    <Box>
      <Box display="flex" flexDirection="row" gap={4}>
        <Controller
          name={nameConfig.availableLanguages}
          control={control}
          render={({ field }) => (
            <>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={
                      Array.isArray(field.value) && field.value.includes("es")
                    }
                    onChange={(e) => {
                      const prev = Array.isArray(field.value)
                        ? field.value
                        : [];
                      field.onChange(
                        e.target.checked
                          ? [...prev.filter((x) => x !== "es"), "es"]
                          : prev.filter((x) => x !== "es"),
                      );
                    }}
                  />
                }
                label="Español"
                sx={{ "& .MuiFormControlLabel-label": { color: "#374151", fontSize: "0.875rem" } }}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={
                      Array.isArray(field.value) && field.value.includes("en")
                    }
                    onChange={(e) => {
                      const prev = Array.isArray(field.value)
                        ? field.value
                        : [];
                      field.onChange(
                        e.target.checked
                          ? [...prev.filter((x) => x !== "en"), "en"]
                          : prev.filter((x) => x !== "en"),
                      );
                    }}
                  />
                }
                label="Inglés"
                sx={{ "& .MuiFormControlLabel-label": { color: "#374151", fontSize: "0.875rem" } }}
              />
            </>
          )}
        />
      </Box>
    </Box>
  );
}
