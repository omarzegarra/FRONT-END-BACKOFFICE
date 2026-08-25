"use client";

import {
  Box,
  TextField,
  Typography,
  FormControlLabel,
  MenuItem,
} from "@mui/material";
import { Controller, useFormContext, useWatch } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { ImageArea } from "modules/corporate-website/shared/ImageArea";
import { CustomSwitch } from "modules/corporate-website/shared/CustomSwitch";
import type { CreateProductFormValues } from "../../../interfaces/CreateProductForm";
import { SafDocumentsTable } from "../SafDocumentsTable";
import { getSegempVariables } from "modules/corporate-website/services/segemp-variables.service";
import { corporateWebsiteQueryKeys } from "modules/corporate-website/constants/query-keys";
import { checkCodigoExists } from "../../../services/product.service";
import { PRODUCT_COMPANY_ID } from "../../../constants";

const LABEL_CLASS = "text-sm font-medium text-slate-700 mb-1 ml-1";
const TEXT_FIELD_SX = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "white",
    height: "56px",
    "& fieldset": { borderRadius: "12px", borderColor: "#E2E8F0" },
  },
};

const SELECT_SX = {
  ...TEXT_FIELD_SX,
  "& .MuiInputLabel-root": {
    color: "#64748B",
    fontSize: "14px",
    fontWeight: 500,
  },
};

const DISABLED_SX = {
  ...TEXT_FIELD_SX,
  "& .MuiOutlinedInput-root": {
    ...TEXT_FIELD_SX["& .MuiOutlinedInput-root"],
    backgroundColor: "#F1F5F9",
    color: "#64748B",
  },
};

export interface SafCreateProductFormProps {
  activeTab: number;
  setActiveTab: (tab: number) => void;
  onImageUpload?: (file: File) => Promise<string | null>;
  onImageDelete?: (fileUrlOrName: string) => Promise<void>;
  productoId?: number;
  companySlug?: string;
}

export function SafCreateProductForm({
  activeTab,
  setActiveTab,
  onImageUpload,
  onImageDelete,
  productoId,
  companySlug,
}: SafCreateProductFormProps) {
  const { control, setValue, setError, clearErrors } =
    useFormContext<CreateProductFormValues>();
  const empresaId = PRODUCT_COMPANY_ID[companySlug ?? ""] ?? null;
  const [fondoId, aPartirDeValue, fechaVigenciaValue] = useWatch({
    control,
    name: ["fondoId", "aPartirDe", "fechaVigencia"],
  });

  const { data: fondoOptions = [] } = useQuery({
    queryKey: corporateWebsiteQueryKeys.segempVariables(23, 1),
    queryFn: () => getSegempVariables(23, 1),
  });

  const selectedFondo = fondoOptions.find((o) => o.codigoTabla === fondoId);
  const isFondoInversion = selectedFondo?.descripcionCorta === "FI";
  const isFondosMutuos = selectedFondo?.descripcionCorta === "FM";

  const tipoDigide = isFondoInversion ? 2 : isFondosMutuos ? 3 : null;

  const { data: tipoOptions = [] } = useQuery({
    queryKey: corporateWebsiteQueryKeys.segempVariables(23, tipoDigide ?? 0),
    queryFn: () => getSegempVariables(23, tipoDigide!),
    enabled: tipoDigide !== null,
  });

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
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
            { id: 0, label: "Productos" },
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

      <Box
        sx={{
          marginTop: 0,
          backgroundColor: activeTab === 0 ? "#fff" : "transparent",
          borderRadius: "12px",
          boxShadow:
            activeTab === 0
              ? "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)"
              : "none",
          padding: activeTab === 0 ? "36px" : 0,
        }}
      >
        {activeTab === 0 && (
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
                      "& .MuiFormControlLabel-label": {
                        marginLeft: 1.5,
                        fontSize: "14px",
                        color: "#64748B",
                      },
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
                      disabled={!!productoId}
                      error={!!error}
                      helperText={error?.message}
                      sx={productoId ? DISABLED_SX : TEXT_FIELD_SX}
                    />
                  )}
                />
              </Box>

              <Box>
                <Typography className={LABEL_CLASS}>Fondo</Typography>
                <Controller
                  name="fondoId"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      select
                      fullWidth
                      disabled={!!productoId}
                      error={!!error}
                      helperText={error?.message}
                      sx={productoId ? DISABLED_SX : SELECT_SX}
                      SelectProps={{ displayEmpty: true }}
                      onChange={(e) => {
                        const selected = fondoOptions.find(
                          (o) => o.codigoTabla === e.target.value,
                        );
                        field.onChange(e.target.value);
                        setValue("fondo", selected?.descripcionLarga ?? "");
                        setValue("tipo", "");
                        setValue("tipoId", "");
                      }}
                    >
                      <MenuItem value="" disabled>
                        Seleccione un Fondo
                      </MenuItem>
                      {fondoOptions.map((opt) => (
                        <MenuItem key={opt.codigoTabla} value={opt.codigoTabla}>
                          {opt.descripcionLarga}
                        </MenuItem>
                      ))}
                    </TextField>
                  )}
                />
              </Box>

              <Box>
                <Typography className={LABEL_CLASS}>Tipo</Typography>
                <Controller
                  name="tipoId"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      select
                      fullWidth
                      disabled={!fondoId || !!productoId}
                      error={!!error}
                      helperText={error?.message}
                      sx={productoId ? DISABLED_SX : SELECT_SX}
                      SelectProps={{ displayEmpty: true }}
                      onChange={(e) => {
                        const selected = tipoOptions.find(
                          (o) => o.codigoTabla === e.target.value,
                        );
                        field.onChange(e.target.value);
                        setValue("tipo", selected?.descripcionLarga ?? "");
                      }}
                    >
                      <MenuItem value="" disabled>
                        {fondoId ? "Seleccione un Tipo" : "Seleccione un Fondo primero"}
                      </MenuItem>
                      {tipoOptions.map((opt) => (
                        <MenuItem key={opt.codigoTabla} value={opt.codigoTabla}>
                          {opt.descripcionLarga}
                        </MenuItem>
                      ))}
                    </TextField>
                  )}
                />
              </Box>

              <Box>
                <Typography className={LABEL_CLASS}>RUC</Typography>
                <Controller
                  name="ruc"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      fullWidth
                      placeholder="RUC"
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
                      onBlur={async (e) => {
                        field.onBlur();
                        const codigo = e.target.value.trim();
                        if (!codigo || !empresaId) return;
                        try {
                          const existe = await checkCodigoExists(
                            empresaId,
                            codigo,
                            productoId,
                          );
                          if (existe) {
                            setError("code", {
                              type: "manual",
                              message: "Este código ya está en uso",
                            });
                          } else {
                            clearErrors("code");
                          }
                        } catch {
                          // silenciar errores de red en la validación
                        }
                      }}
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
                  render={({ field, fieldState: { error } }) => {
                    const raw = field.value;
                    let displayValue = raw;
                    if (raw) {
                      const d = new Date(raw);
                      if (!isNaN(d.getTime())) {
                        const day = String(d.getDate()).padStart(2, "0");
                        const month = String(d.getMonth() + 1).padStart(2, "0");
                        const year = d.getFullYear();
                        displayValue = `${day}/${month}/${year}`;
                      }
                    }
                    return (
                      <TextField
                        {...field}
                        value={displayValue ?? ""}
                        fullWidth
                        disabled
                        error={!!error}
                        helperText={error?.message}
                        sx={{
                          ...TEXT_FIELD_SX,
                          "& .MuiOutlinedInput-root": {
                            ...TEXT_FIELD_SX["& .MuiOutlinedInput-root"],
                            backgroundColor: "#F1F5F9",
                            color: "#64748B",
                          },
                        }}
                      />
                    );
                  }}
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
                emptySubtitle="Aceptamos .gif, .jpg, and .png"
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
                        "& fieldset": {
                          borderRadius: "12px",
                          borderColor: "#E2E8F0",
                        },
                      },
                    }}
                  />
                )}
              />
            </Box>

            {isFondoInversion && (
              <>
                <Box sx={{ pt: 1 }}>
                  <Typography
                    sx={{
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "#1E293B",
                      mb: 2,
                    }}
                  >
                    Plazo de duración
                  </Typography>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      gap: 3,
                    }}
                  >
                    <Box>
                      <Typography className={LABEL_CLASS}>
                        Plazo de duración
                      </Typography>
                      <Controller
                        name="plazo"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                          <TextField
                            {...field}
                            fullWidth
                            placeholder="Plazo de duración"
                            error={!!error}
                            helperText={error?.message}
                            sx={TEXT_FIELD_SX}
                          />
                        )}
                      />
                    </Box>
                    <Box>
                      <Typography className={LABEL_CLASS}>
                        A partir del:
                      </Typography>
                      <Controller
                        name="aPartirDe"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                          <TextField
                            {...field}
                            fullWidth
                            type="date"
                            error={!!error}
                            helperText={error?.message}
                            sx={TEXT_FIELD_SX}
                            inputProps={{ max: fechaVigenciaValue || undefined }}
                          />
                        )}
                      />
                    </Box>
                    <Box>
                      <Typography className={LABEL_CLASS}>
                        Fecha de vigencia hasta:
                      </Typography>
                      <Controller
                        name="fechaVigencia"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                          <TextField
                            {...field}
                            fullWidth
                            type="date"
                            error={!!error}
                            helperText={error?.message}
                            sx={TEXT_FIELD_SX}
                            inputProps={{ min: aPartirDeValue || undefined }}
                          />
                        )}
                      />
                    </Box>
                  </Box>
                </Box>

                <Box sx={{ pt: 3 }}>
                  <Typography
                    sx={{
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "#1E293B",
                      mb: 2,
                    }}
                  >
                    Rentabilidad
                  </Typography>
                  <Box>
                    <Typography className={LABEL_CLASS}>Descripción</Typography>
                    <Controller
                      name="rentabilidad"
                      control={control}
                      render={({ field, fieldState: { error } }) => (
                        <TextField
                          {...field}
                          fullWidth
                          multiline
                          rows={2}
                          placeholder="Descripción de la rentabilidad"
                          error={!!error}
                          helperText={error?.message}
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: "12px",
                              backgroundColor: "white",
                              "& fieldset": {
                                borderRadius: "12px",
                                borderColor: "#E2E8F0",
                              },
                            },
                          }}
                        />
                      )}
                    />
                  </Box>
                </Box>
              </>
            )}

            {isFondosMutuos && (
              <>
                <Box sx={{ pt: 1 }}>
                  <Typography
                    sx={{
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "#1E293B",
                      mb: 2,
                    }}
                  >
                    Características Generales
                  </Typography>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      gap: 3,
                    }}
                  >
                    <Box>
                      <Typography className={LABEL_CLASS}>
                        Tipo de Fondo Mutuo
                      </Typography>
                      <Controller
                        name="tipoFondoMutuo"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                          <TextField
                            {...field}
                            fullWidth
                            placeholder="Tipo de fondo mutuo"
                            error={!!error}
                            helperText={error?.message}
                            sx={TEXT_FIELD_SX}
                          />
                        )}
                      />
                    </Box>
                    <Box>
                      <Typography className={LABEL_CLASS}>
                        Plazo sugerido de inversión
                      </Typography>
                      <Controller
                        name="plazoSugeridoInversion"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                          <TextField
                            {...field}
                            fullWidth
                            placeholder="Plazo sugerido de inversión"
                            error={!!error}
                            helperText={error?.message}
                            sx={TEXT_FIELD_SX}
                          />
                        )}
                      />
                    </Box>
                    <Box>
                      <Typography className={LABEL_CLASS}>
                        Disponibilidad del Rescate
                      </Typography>
                      <Controller
                        name="disponibilidadRescate"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                          <TextField
                            {...field}
                            fullWidth
                            placeholder="Disponibilidad del rescate"
                            error={!!error}
                            helperText={error?.message}
                            sx={TEXT_FIELD_SX}
                          />
                        )}
                      />
                    </Box>
                    <Box>
                      <Typography className={LABEL_CLASS}>
                        Inversión (monto mínimo de inversión)
                      </Typography>
                      <Controller
                        name="inversionMinima"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                          <TextField
                            {...field}
                            fullWidth
                            placeholder="Ej: S/ 10,000.00"
                            error={!!error}
                            helperText={error?.message}
                            sx={TEXT_FIELD_SX}
                          />
                        )}
                      />
                    </Box>
                    <Box>
                      <Typography className={LABEL_CLASS}>
                        Tiempo mínimo de permanencia
                      </Typography>
                      <Controller
                        name="tiempoMinimoPermanencia"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                          <TextField
                            {...field}
                            fullWidth
                            placeholder="Ej: 1 año"
                            error={!!error}
                            helperText={error?.message}
                            sx={TEXT_FIELD_SX}
                          />
                        )}
                      />
                    </Box>
                    <Box>
                      <Typography className={LABEL_CLASS}>
                        Asignación de valor cuota por suscripción o retiros:
                      </Typography>
                      <Controller
                        name="asignacionValorCuota"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                          <TextField
                            {...field}
                            fullWidth
                            placeholder="Ej: Se asignará el VC del día anterior"
                            error={!!error}
                            helperText={error?.message}
                            sx={TEXT_FIELD_SX}
                          />
                        )}
                      />
                    </Box>
                  </Box>
                </Box>

                <Box sx={{ pt: 3 }}>
                  <Typography
                    sx={{
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "#1E293B",
                      mb: 2,
                    }}
                  >
                    Comisiones
                  </Typography>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      gap: 3,
                    }}
                  >
                    <Box>
                      <Typography className={LABEL_CLASS}>
                        Suscripción
                      </Typography>
                      <Controller
                        name="comisionSuscripcion"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                          <TextField
                            {...field}
                            fullWidth
                            placeholder="Ej: 0.015% + IGV"
                            error={!!error}
                            helperText={error?.message}
                            sx={TEXT_FIELD_SX}
                          />
                        )}
                      />
                    </Box>
                    <Box>
                      <Typography className={LABEL_CLASS}>
                        Comisión Unificada
                      </Typography>
                      <Controller
                        name="comisionUnificada"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                          <TextField
                            {...field}
                            fullWidth
                            placeholder="Ej: 1.00% + IGV"
                            error={!!error}
                            helperText={error?.message}
                            sx={TEXT_FIELD_SX}
                          />
                        )}
                      />
                    </Box>
                    <Box>
                      <Typography className={LABEL_CLASS}>
                        Todas las comisiones son vigentes desde el:
                      </Typography>
                      <Controller
                        name="comisionVigencia"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                          <TextField
                            {...field}
                            fullWidth
                            type="date"
                            error={!!error}
                            helperText={error?.message}
                            sx={TEXT_FIELD_SX}
                          />
                        )}
                      />
                    </Box>
                  </Box>
                </Box>

                <Box sx={{ pt: 3 }}>
                  <Typography
                    sx={{
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "#1E293B",
                      mb: 2,
                    }}
                  >
                    Rescate
                  </Typography>
                  <Box>
                    <Typography className={LABEL_CLASS}>
                      Rescate (Importante: Aplica en los casos donde no haya
                      cumplido con el plazo mínimo de permanencia)
                    </Typography>
                    <Controller
                      name="comisionRescate"
                      control={control}
                      render={({ field, fieldState: { error } }) => (
                        <TextField
                          {...field}
                          fullWidth
                          placeholder="Ej: 0.015% + IGV"
                          error={!!error}
                          helperText={error?.message}
                          sx={TEXT_FIELD_SX}
                        />
                      )}
                    />
                  </Box>
                </Box>
              </>
            )}
          </Box>
        )}

        {activeTab === 1 && (
          <Box sx={{ mt: 2 }}>
            <SafDocumentsTable productoId={productoId} idFondo={fondoId || null} />
          </Box>
        )}
      </Box>
    </Box>
  );
}
