"use client";

import { Box, TextField, Typography, FormControlLabel } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { ImageArea } from "modules/corporate-website/shared/ImageArea";
import { CustomSwitch } from "modules/corporate-website/shared/CustomSwitch";
import type { CreateProductFormValues } from "../../../interfaces/CreateProductForm";
import { SabDocumentsTable } from "../SabDocumentsTable";

const LABEL_CLASS = "text-sm font-medium text-slate-700 mb-1 ml-1";
const TEXT_FIELD_SX = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "white",
    height: "56px",
    "& fieldset": { borderRadius: "12px" },
  },
};

interface SabCreateProductFormProps {
  companyLabel: string;
  activeTab: number;
  setActiveTab: (tab: number) => void;
  onImageUpload?: (file: File) => Promise<string | null>;
  onImageDelete?: (fileUrlOrName: string) => Promise<void>;
  productoId?: number;
  hasActiveDocConfig?: boolean;
}

export function SabCreateProductForm({
  companyLabel,
  activeTab,
  setActiveTab,
  onImageUpload,
  onImageDelete,
  productoId,
  hasActiveDocConfig = false,
}: SabCreateProductFormProps) {
  const { control } = useFormContext<CreateProductFormValues>();

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      {hasActiveDocConfig && (
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-start",
          mt: 2,
          mb: 2,
        }}
      >
        <Box
            sx={{
              display: "flex",
              backgroundColor: "#EBEEF2",
              padding: "6px",
              borderRadius: "100px",
              gap: 1,
            }}
          >
            {[
              { id: 0, label: "Datos generales" },
              { id: 1, label: "Documentos" },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <Box
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  sx={{
                    padding: "14px 24px",
                    minHeight: "44px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "100px",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: 600,
                    transition: "all 0.2s ease",
                    backgroundColor: isActive ? "#FFFFFF" : "transparent",
                    color: isActive ? "#1e293b" : "#64748B",
                    boxShadow: isActive
                      ? "0 2px 10px rgba(0, 0, 0, 0.1)"
                      : "none",
                  }}
                >
                  {tab.label}
                </Box>
              );
            })}
        </Box>
      </Box>
      )}

      <Box
        sx={{
          marginTop: 0,
          backgroundColor: !hasActiveDocConfig || activeTab === 0 ? "#fff" : "transparent",
          borderRadius: "12px",
          boxShadow:
            !hasActiveDocConfig || activeTab === 0
              ? "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)"
              : "none",
          padding: !hasActiveDocConfig || activeTab === 0 ? "36px" : 0,
        }}
      >
        {(!hasActiveDocConfig || activeTab === 0) && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Typography className={LABEL_CLASS}>Estado:</Typography>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={
                      <CustomSwitch
                        checked={!!field.value}
                        onChange={(e) => field.onChange(e.target.checked)}
                        sx={{ color: "#2563EB" }}
                      />
                    }
                    label={field.value ? "Activo" : "Inactivo"}
                    sx={{
                      marginLeft: 0,
                      "& .MuiFormControlLabel-label": { marginLeft: 1.5 },
                    }}
                  />
                )}
              />
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 3,
              }}
            >
              <Box>
                <Typography className={LABEL_CLASS}>
                  Nombre de producto
                </Typography>
                <Controller
                  name="name"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      fullWidth
                      placeholder="Nombre de producto"
                      error={!!error}
                      helperText={error?.message}
                      sx={TEXT_FIELD_SX}
                    />
                  )}
                />
              </Box>

              <Box>
                <Typography className={LABEL_CLASS}>Código</Typography>
                <Controller
                  name="code"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      fullWidth
                      placeholder="Código"
                      error={!!error}
                      helperText={error?.message}
                      sx={TEXT_FIELD_SX}
                    />
                  )}
                />
              </Box>

              <Box>
                <Typography className={LABEL_CLASS}>
                  Fecha de creación
                </Typography>
                <Controller
                  name="creationDate"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      fullWidth
                      disabled
                      type="date"
                      error={!!error}
                      helperText={error?.message}
                      InputLabelProps={{ shrink: true }}
                      sx={{
                        ...TEXT_FIELD_SX,
                        "& .MuiOutlinedInput-root": {
                          ...TEXT_FIELD_SX["& .MuiOutlinedInput-root"],
                          backgroundColor: "#F1F5F9",
                          color: "#64748B",
                          "& .MuiOutlinedInput-notchedOutline": {
                            borderColor: "#E2E8F0",
                          },
                        },
                      }}
                    />
                  )}
                />
              </Box>
            </Box>

            <Box>
              <Typography className={LABEL_CLASS}>Imagen</Typography>
              <ImageArea
                name="image"
                control={control}
                label=""
                onUpload={onImageUpload}
                onDelete={onImageDelete}
                emptyTitle="Arrastra o sube tus archivos"
                emptySubtitle="Aceptamos .gif, .jpg y .png"
                height={430}
              />
            </Box>

            <Box>
              <Typography className={LABEL_CLASS}>Objetivo</Typography>
              <Controller
                name="objective"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    {...field}
                    fullWidth
                    multiline
                    rows={4}
                    placeholder="Objetivo del producto"
                    error={!!error}
                    helperText={error?.message}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                        backgroundColor: "white",
                        "& fieldset": { borderRadius: "12px" },
                      },
                    }}
                  />
                )}
              />
            </Box>
          </Box>
        )}

        {hasActiveDocConfig && activeTab === 1 && (
          <Box sx={{ mt: 2 }}>
            <SabDocumentsTable productoId={productoId} />
          </Box>
        )}
      </Box>
    </Box>
  );
}
