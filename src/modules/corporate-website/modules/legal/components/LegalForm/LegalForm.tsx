"use client";

import { Box, TextField, Typography } from "@mui/material";
import { Controller, FormProvider } from "react-hook-form";
import { RichTextEditor } from "modules/ui/RichTextEditor/RichTextEditor";
import type { LegalSectionFormValues } from "../../interfaces/LegalForm";
import type { LegalTabId } from "../../constants";
import type { UseFormReturn } from "react-hook-form";

const LABEL_CLASS = "text-sm font-medium text-slate-700 mb-1 ml-1";

const TITLE_PLACEHOLDER: Record<
  "data-protection" | "terms-and-conditions",
  string
> = {
  "data-protection": "Ej. Políticas de Protección de Datos Personales",
  "terms-and-conditions": "Ej. Términos y condiciones de uso",
};

const TEXT_FIELD_SX = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "white",
    height: "56px",
    "& fieldset": { borderRadius: "12px" },
  },
};

interface LegalFormProps {
  methods: UseFormReturn<LegalSectionFormValues>;
  activeTab: "data-protection" | "terms-and-conditions";
}

export function LegalForm({ methods, activeTab }: LegalFormProps) {
  return (
    <FormProvider {...methods}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <Box>
          <Typography className={LABEL_CLASS}>Titulo</Typography>
          <Controller
            name="title"
            control={methods.control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                placeholder={TITLE_PLACEHOLDER[activeTab]}
                sx={TEXT_FIELD_SX}
              />
            )}
          />
        </Box>
        {activeTab === "terms-and-conditions" && (
          <Box>
            <Typography className={LABEL_CLASS}>Subtítulo</Typography>
            <Controller
              name="subtitle"
              control={methods.control}
              render={({ field }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  fullWidth
                  placeholder="Ej. Vigentes desde 2026"
                  sx={TEXT_FIELD_SX}
                />
              )}
            />
          </Box>
        )}
        <Box>
          <Typography className={LABEL_CLASS} sx={{ mb: 1, display: "block" }}>
            Contenido
          </Typography>
          <Box
            sx={{
              border: "1px solid #E2E8F0",
              borderRadius: "12px",
              overflow: "hidden",
            }}
          >
            <RichTextEditor
              control={methods.control}
              name="content"
              toolbarPreset="newsArticle"
              maxHeight={620}
            />
          </Box>
        </Box>
      </Box>
    </FormProvider>
  );
}
