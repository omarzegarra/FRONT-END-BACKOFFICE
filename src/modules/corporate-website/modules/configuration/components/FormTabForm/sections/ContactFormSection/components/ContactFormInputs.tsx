"use client";

import { Box, TextField, Typography, MenuItem, IconButton } from "@mui/material";
import { Controller, useFieldArray } from "react-hook-form";
import type { ContactFormSectionProps } from "../interfaces/ContactFormSectionProps";

const fieldSx = { "& .MuiOutlinedInput-root": { borderRadius: "12px" } };

export function ContactFormInputs({
  control,
  nameConfig,
}: ContactFormSectionProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: nameConfig.emails as never,
  });

  return (
    <Box className="flex flex-col gap-4">
      <Box>
        <Typography sx={{ color: "#1e293b", mb: 1.5 }}>
          Selecciona la empresa
        </Typography>
        <Controller
          name={nameConfig.company}
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              select
              fullWidth
              sx={fieldSx}
            >
              <MenuItem value="sab">Sociedad Agente de Bolsa</MenuItem>
              <MenuItem value="saf">Sociedad Administradora de Fondos</MenuItem>
              <MenuItem value="st">Sociedad Titulizadora</MenuItem>
              <MenuItem value="corfi">Corporación Fiduciaria</MenuItem>
            </TextField>
          )}
        />
      </Box>

      <Box
        sx={{
          border: "1px solid #e2e8f0",
          borderRadius: "16px",
          p: 3,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Box>
          <Typography sx={{ color: "#1e293b", mb: 1.5 }}>Título</Typography>
          <Controller
            name={nameConfig.title}
            control={control}
            render={({ field }) => (
              <TextField {...field} fullWidth placeholder="Contáctanos" sx={fieldSx} />
            )}
          />
        </Box>

        <Box>
          <Typography sx={{ color: "#1e293b", mb: 1.5 }}>Teléfono</Typography>
          <Controller
            name={nameConfig.phone}
            control={control}
            render={({ field }) => (
              <TextField {...field} fullWidth placeholder="(511) 611 8000" sx={fieldSx} />
            )}
          />
        </Box>

        <Box>
          <Typography sx={{ color: "#1e293b", mb: 1.5 }}>Whatsapp</Typography>
          <Controller
            name={nameConfig.whatsapp}
            control={control}
            render={({ field }) => (
              <TextField {...field} fullWidth placeholder="(511) 611 8000" sx={fieldSx} />
            )}
          />
        </Box>

        <Box>
          <Typography sx={{ color: "#1e293b", mb: 1.5 }}>Dirección</Typography>
          <Controller
            name={nameConfig.address}
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                placeholder="Av. El Derby 250 - Piso 20, Santiago de Surco, Lima, Perú."
                sx={fieldSx}
              />
            )}
          />
        </Box>

        <Box>
          <Typography sx={{ color: "#1e293b", mb: 1.5 }}>Texto del botón</Typography>
          <Controller
            name={nameConfig.buttonText}
            control={control}
            render={({ field }) => (
              <TextField {...field} fullWidth placeholder="Enviar" sx={fieldSx} />
            )}
          />
        </Box>

        <Box>
          <Typography sx={{ color: "#1e293b", mb: 1.5 }}>
            Mensaje de confirmación - Título
          </Typography>
          <Controller
            name={nameConfig.confirmTitle}
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                placeholder="¡Gracias por suscribirte!"
                sx={fieldSx}
              />
            )}
          />
        </Box>

        <Box>
          <Typography sx={{ color: "#1e293b", mb: 1.5 }}>
            Mensaje de confirmación - Texto descriptivo
          </Typography>
          <Controller
            name={nameConfig.confirmText}
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                multiline
                rows={3}
                placeholder="Tu registro al boletín se ha realizado con éxito."
                sx={fieldSx}
              />
            )}
          />
        </Box>

        {/* Correos de destino dinámicos */}
        <Box display="flex" flexDirection="column" gap={1.5}>
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Typography sx={{ color: "#1e293b" }}>
              Correos de destino
            </Typography>
            <Typography
              component="button"
              type="button"
              onClick={() => append("")}
              sx={{
                color: "#3b82f6",
                fontSize: "0.875rem",
                fontWeight: 500,
                cursor: "pointer",
                background: "none",
                border: "none",
                p: 0,
                "&:hover": { textDecoration: "underline" },
              }}
            >
              + Agregar correo
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" },
              gap: 1.5,
            }}
          >
          {fields.map((field, index) => (
            <Box key={field.id} display="flex" gap={1} alignItems="center">
              <Controller
                name={`${nameConfig.emails}.${index}` as never}
                control={control}
                render={({ field: f, fieldState: { error } }) => (
                  <TextField
                    {...f}
                    fullWidth
                    placeholder="correo@empresa.com"
                    error={!!error}
                    helperText={error?.message}
                    sx={fieldSx}
                  />
                )}
              />
              {fields.length > 1 && (
                <IconButton
                  onClick={() => remove(index)}
                  size="medium"
                  sx={{ color: "#ef4444", flexShrink: 0 }}
                  title="Eliminar correo"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14H6L5 6" />
                    <path d="M10 11v6M14 11v6" />
                    <path d="M9 6V4h6v2" />
                  </svg>
                </IconButton>
              )}
            </Box>
          ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
