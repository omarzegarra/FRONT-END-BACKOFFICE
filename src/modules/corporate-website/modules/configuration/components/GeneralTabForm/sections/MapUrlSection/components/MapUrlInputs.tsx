import { Box, TextField, Typography, Alert } from "@mui/material";
import { Controller } from "react-hook-form";
import type { MapUrlSectionProps } from "../interfaces/MapUrlSectionProps";

const LABEL_CLASS = "text-sm font-medium text-slate-700 mb-1 ml-1";

export function MapUrlInputs({ control, nameConfig }: MapUrlSectionProps) {
  return (
    <Box className="flex flex-col gap-4">
      <Alert
        severity="info"
        sx={{
          borderRadius: "12px",
          fontSize: "0.8rem",
          "& .MuiAlert-message": { lineHeight: 1.7 },
        }}
      >
        <strong>¿Cómo obtener la URL del mapa?</strong>
        <ol style={{ margin: "6px 0 0 0", paddingLeft: "18px" }}>
          <li>Abre <strong>Google Maps</strong> y busca la dirección de la empresa.</li>
          <li>Haz clic en <strong>Compartir</strong> (ícono de compartir).</li>
          <li>Selecciona la pestaña <strong>"Incorporar un mapa"</strong>.</li>
          <li>Copia solo el valor del atributo <code style={{ background: "#e0f2fe", padding: "0 3px", borderRadius: 3 }}>src="..."</code> que aparece en el código HTML.</li>
          <li>Pega esa URL en el campo de abajo.</li>
        </ol>
        <Typography sx={{ mt: 1, fontSize: "0.75rem", color: "#0369a1" }}>
          Ejemplo: <code style={{ fontSize: "0.72rem" }}>https://www.google.com/maps/embed?pb=!1m18!...</code>
        </Typography>
      </Alert>

      <Box>
        <Typography className={LABEL_CLASS}>URL del mapa</Typography>
        <Controller
          name={nameConfig.mapUrl}
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              fullWidth
              placeholder="https://www.google.com/maps/embed?pb=!1m18!..."
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          )}
        />
      </Box>
    </Box>
  );
}
