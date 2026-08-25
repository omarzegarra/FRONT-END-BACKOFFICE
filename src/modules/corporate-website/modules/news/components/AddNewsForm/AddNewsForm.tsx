"use client";

import {
  Box,
  TextField,
  Select,
  MenuItem,
  Typography,
  FormControlLabel,
  Checkbox,
  Paper,
} from "@mui/material";
import { LinkIcon } from "@heroicons/react/24/outline";
import { Controller, useFormContext } from "react-hook-form";
import { PageHeader } from "modules/corporate-website/shared/PageHeader";
import { RichTextEditor } from "modules/ui/RichTextEditor/RichTextEditor";
import { ImageArea } from "modules/corporate-website/shared/ImageArea";
import { LabelsAutocomplete } from "../LabelsAutocomplete/LabelsAutocomplete";
import type { AddNewsFormValues } from "../../interfaces/AddNewsForm";
import { NEWS_COMPANIES } from "../../constants";

const LABEL_CLASS = "text-sm font-medium text-slate-700 mb-1 ml-1";

const TEXT_FIELD_SX = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "white",
    height: "56px",
    "& fieldset": { borderRadius: "12px" },
  },
};

const SELECT_SX = {
  borderRadius: "12px",
  height: "56px",
  backgroundColor: "white",
  "& fieldset": { borderRadius: "12px" },
  "& .MuiSelect-select": { height: "56px", boxSizing: "border-box" },
};

interface AddNewsFormProps {
  onSave: () => void;
  isSaving: boolean;
  isEditMode?: boolean;
  onImageUpload?: (file: File) => Promise<string | null>;
  onImageDelete?: (fileUrlOrName: string) => Promise<void>;
}

export function AddNewsForm({
  onSave,
  isSaving,
  isEditMode = false,
  onImageUpload,
  onImageDelete,
}: AddNewsFormProps) {
  const { control } = useFormContext<AddNewsFormValues>();

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <PageHeader
        breadcrumbItems={[
          { label: "Panel Administrativo", href: "/intranet/" },
          {
            label: "Mantenimiento Web Coril",
            href: "/intranet/corporate-website",
          },
          { label: "Noticias", href: "/intranet/corporate-website/news" },
          { label: isEditMode ? "Editar noticia" : "Agregar noticia" },
        ]}
        pageTitle={isEditMode ? "Editar noticia" : "Agregar noticia"}
        action={{
          label: "Guardar cambios",
          onClick: onSave,
          loading: isSaving,
          loadingLabel: "Guardando...",
        }}
      />

      <Box
        component="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          backgroundColor: "#fff",
          borderRadius: "12px",
          boxShadow:
            "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
          padding: "24px",
        }}
      >
        <Box>
          <Typography
            sx={{
              fontWeight: 600,
              color: "#1e293b",
              fontSize: "16px",
              mb: 2,
            }}
          >
            Configuración general
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: 2,
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Box>
                <Typography className={LABEL_CLASS}>Título</Typography>
                <Controller
                  name="title"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      fullWidth
                      placeholder="Digite título"
                      error={!!error}
                      helperText={error?.message}
                      sx={TEXT_FIELD_SX}
                    />
                  )}
                />
              </Box>

              <Box>
                <Typography className={LABEL_CLASS}>Empresa</Typography>
                <Controller
                  name="company"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      fullWidth
                      displayEmpty
                      variant="outlined"
                      renderValue={(v) => v || "Seleccione"}
                      sx={SELECT_SX}
                      MenuProps={{
                        PaperProps: {
                          sx: { borderRadius: "12px", mt: 1.5 },
                        },
                      }}
                    >
                      <MenuItem value="">
                        <em>Seleccione</em>
                      </MenuItem>
                      {NEWS_COMPANIES.map((company) => (
                        <MenuItem key={company} value={company}>
                          {company}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
              </Box>
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <LabelsAutocomplete />

              <Box sx={{ mt: 1 }}>
                <Controller
                  name="isPublished"
                  control={control}
                  render={({ field }) => (
                    <FormControlLabel
                      control={
                        <Checkbox
                          {...field}
                          checked={field.value}
                          sx={{
                            color: "#94a3b8",
                            "&.Mui-checked": {
                              color: "#3b82f6",
                            },
                            "& .MuiSvgIcon-root": { fontSize: 20 },
                          }}
                        />
                      }
                      label={
                        <Typography
                          sx={{
                            fontSize: "14px",
                            color: "#334155",
                            fontWeight: 500,
                          }}
                        >
                          ¿Publicar?
                        </Typography>
                      }
                    />
                  )}
                />
              </Box>
            </Box>
          </Box>
        </Box>

        <Box>
          <Typography
            sx={{
              fontWeight: 600,
              color: "#1e293b",
              fontSize: "16px",
              mb: 2,
            }}
          >
            Contenido del artículo
          </Typography>
          <Box
            sx={{
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              overflow: "hidden",
            }}
          >
            <RichTextEditor
              control={control}
              name="content"
              toolbarPreset="newsArticle"
            />
          </Box>
          <Paper
            elevation={0}
            sx={{
              mt: 1,
              px: 2,
              py: 1.25,
              borderRadius: "10px",
              backgroundColor: "#EFF6FF",
              border: "1px solid #BFDBFE",
              display: "flex",
              alignItems: "flex-start",
              gap: 1.25,
            }}
          >
            <LinkIcon style={{ width: 16, height: 16, color: "#2563EB", marginTop: 2, flexShrink: 0 }} />
            <Typography sx={{ fontSize: "0.8rem", color: "#1D4ED8", lineHeight: 1.6 }}>
              <strong>¿Cómo agregar un hipervínculo?</strong> Selecciona el texto que quieres enlazar, luego haz clic en el ícono{" "}
              <LinkIcon style={{ width: 12, height: 12, display: "inline", verticalAlign: "middle" }} />{" "}
              de la barra del editor, ingresa la URL y confirma.
            </Typography>
          </Paper>
        </Box>

        <Box>
          <Typography
            sx={{
              fontWeight: 600,
              color: "#1e293b",
              fontSize: "16px",
              mb: 2,
            }}
          >
            Imagen
          </Typography>
          <Controller
            name="image"
            control={control}
            render={({ field }) => (
              <ImageArea
                label=""
                value={field.value}
                onChange={field.onChange}
                onUpload={onImageUpload}
                onDelete={onImageDelete}
                emptyTitle="Arrastra o sube tu imagen"
                emptySubtitle="Aceptamos .gif, .jpg y .png"
                height={280}
              />
            )}
          />
        </Box>
      </Box>
    </Box>
  );
}
