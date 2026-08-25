"use client";

import { Box, TextField, Typography } from "@mui/material";
import { Controller, FormProvider } from "react-hook-form";
import type { LegalSectionFormValues } from "../../interfaces/LegalForm";
import type { UseFormReturn } from "react-hook-form";

const LABEL_CLASS = "text-sm font-medium text-slate-700 mb-1 ml-1";

const INPUT_ROOT = {
  borderRadius: "12px",
  backgroundColor: "white",
  "& fieldset": { borderRadius: "12px", borderColor: "#E2E8F0" },
};

const TEXT_FIELD_SX = {
  "& .MuiOutlinedInput-root": { ...INPUT_ROOT, height: "56px" },
};

const MULTILINE_SX = {
  "& .MuiOutlinedInput-root": {
    ...INPUT_ROOT,
    minHeight: "80px",
    height: "auto",
    alignItems: "flex-start",
  },
};

interface ComplaintsBookFormProps {
  methods: UseFormReturn<LegalSectionFormValues>;
}

export function ComplaintsBookForm({ methods }: ComplaintsBookFormProps) {
  return (
    <FormProvider {...methods}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <Typography sx={{ fontWeight: 450, color: "#1e293b", mb: 0 }}>
          General
        </Typography>

        <Box>
          <Typography className={LABEL_CLASS}>Título</Typography>
          <Controller
            name="title"
            control={methods.control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                placeholder="Libro de reclamaciones"
                sx={TEXT_FIELD_SX}
              />
            )}
          />
        </Box>

        <Box>
          <Typography className={LABEL_CLASS}>Descripción</Typography>
          <Controller
            name="description"
            control={methods.control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                multiline
                minRows={3}
                placeholder="Conforme a lo establecido en el Código de Protección y Defensa del Consumidor, esta institución cuenta con un libro de reclamaciones a su disposición"
                sx={MULTILINE_SX}
              />
            )}
          />
        </Box>

        <Box>
          <Typography className={LABEL_CLASS}>Nota:</Typography>
          <Controller
            name="note"
            control={methods.control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                multiline
                minRows={2}
                placeholder="Si la queja o reclamo se relaciona con un proyecto entregado, consignar a la oficina principal."
                sx={MULTILINE_SX}
              />
            )}
          />
        </Box>

        <Box>
          <Typography className={LABEL_CLASS}>Texto del botón</Typography>
          <Controller
            name="buttonText"
            control={methods.control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                placeholder="Enviar"
                sx={TEXT_FIELD_SX}
              />
            )}
          />
        </Box>

        <Box>
          <Typography className={LABEL_CLASS}>URL de botón</Typography>
          <Controller
            name="buttonUrl"
            control={methods.control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                placeholder="https://www.grupocoril.com/terminos-y-condiciones/"
                sx={TEXT_FIELD_SX}
              />
            )}
          />
        </Box>

        <Box>
          <Typography className={LABEL_CLASS}>Mensaje de confirmación - Título</Typography>
          <Controller
            name="confirmationTitle"
            control={methods.control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                placeholder="¡Gracias por suscribirte!"
                sx={TEXT_FIELD_SX}
              />
            )}
          />
        </Box>

        <Box>
          <Typography className={LABEL_CLASS}>Mensaje de confirmación - Texto descriptivo</Typography>
          <Controller
            name="confirmationText"
            control={methods.control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                multiline
                minRows={3}
                placeholder="Tu registro al boletin se ha realizado con éxito. Muy pronto recibirás nuestras últimas novedades en tu correo."
                sx={MULTILINE_SX}
              />
            )}
          />
        </Box>

        <Box>
          <Typography className={LABEL_CLASS}>Correo de destino</Typography>
          <Controller
            name="destinationEmail"
            control={methods.control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                placeholder="Correo@gmail.com"
                sx={TEXT_FIELD_SX}
              />
            )}
          />
        </Box>
      </Box>
    </FormProvider>
  );
}
