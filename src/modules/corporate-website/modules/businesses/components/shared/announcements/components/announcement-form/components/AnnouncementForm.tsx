"use client";

import {
  Box,
  Typography,
  TextField,
  FormControlLabel,
  Radio,
  RadioGroup,
  Paper,
} from "@mui/material";
import { LinkIcon } from "@heroicons/react/24/outline";
import { CustomSwitch } from "modules/corporate-website/shared/CustomSwitch";
import { ImageArea } from "modules/corporate-website/shared/ImageArea";
import { RichTextEditorUncontrolled } from "modules/ui/RichTextEditor/RichTextEditor";
import type { AnnouncementFormProps } from "../interfaces/AnnouncementFormProps";

const LABEL_CLASS = "text-sm font-medium text-gray-700 mb-1.5 ml-1";
const INPUT_SX = { "& .MuiOutlinedInput-root": { borderRadius: "12px" } };

export const AnnouncementForm = ({
  data,
  onChange,
  onUpload,
  onDelete,
}: AnnouncementFormProps) => (
  <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
    <Box display="flex" alignItems="center" gap={2}>
      <Typography className={LABEL_CLASS} sx={{ mb: 0 }}>
        Estado:
      </Typography>
      <CustomSwitch
        checked={data.statusActive}
        onChange={(e) => onChange({ statusActive: e.target.checked })}
        color="primary"
        size="medium"
      />
      <Typography
        sx={{ fontSize: "0.875rem", fontWeight: 500, color: "#64748b" }}
      >
        {data.statusActive ? "Activo" : "Inactivo"}
      </Typography>
    </Box>
    <Box>
      <Typography className={LABEL_CLASS}>Título</Typography>
      <TextField
        placeholder="Ej: Comunicado importante para nuestros clientes"
        value={data.title}
        onChange={(e) => onChange({ title: e.target.value })}
        fullWidth
        variant="outlined"
        sx={INPUT_SX}
        helperText="Sé breve y directo. Este título aparecerá como encabezado del comunicado."
        FormHelperTextProps={{ sx: { mx: 0.5, color: "#64748b" } }}
      />
    </Box>
    <Box>
      <Typography className={LABEL_CLASS}>Descripción</Typography>
      <Box
        sx={{
          border: "1px solid #E2E8F0",
          borderRadius: "12px",
          mt: 0.5,
        }}
      >
        <RichTextEditorUncontrolled
          placeholder="Descripción"
          value={data.description}
          onChange={(val) => onChange({ description: val })}
          toolbarPreset="linkOnly"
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
      <Typography className={LABEL_CLASS} sx={{ mb: 1.5 }}>
        Publicación
      </Typography>
      <RadioGroup
        row
        value={data.publishNow ? "now" : "scheduled"}
        onChange={(e) => {
          const value = e.target.value;
          if (value === "now") {
            onChange({ publishNow: true });
            return;
          }
          const now = new Date();
          const year = now.getFullYear();
          const month = String(now.getMonth() + 1).padStart(2, "0");
          const day = String(now.getDate()).padStart(2, "0");
          const hours = String(now.getHours()).padStart(2, "0");
          const minutes = String(now.getMinutes()).padStart(2, "0");
          const todayStr = `${year}-${month}-${day}`;
          const timeStr = `${hours}:${minutes}`;
          onChange({
            publishNow: false,
            publishFromDate: todayStr,
            publishFromTime: timeStr,
          });
        }}
      >
        <FormControlLabel
          value="now"
          control={<Radio size="small" />}
          label="Publicar ahora"
          sx={{ "& .MuiFormControlLabel-label": { color: "#374151", fontSize: "0.875rem" } }}
        />
        <FormControlLabel
          value="scheduled"
          control={<Radio size="small" />}
          label="Programar publicación"
          sx={{ "& .MuiFormControlLabel-label": { color: "#374151", fontSize: "0.875rem" } }}
        />
      </RadioGroup>
    </Box>
    {!data.publishNow && (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <Box>
          <Typography className={LABEL_CLASS} sx={{ mb: 1 }}>
            Publicar desde:
          </Typography>
          <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="caption"
                color="text.secondary"
                display="block"
                sx={{ mb: 0.5 }}
              >
                Fecha de inicio
              </Typography>
              <TextField
                type="date"
                value={data.publishFromDate || ""}
                onChange={(e) => onChange({ publishFromDate: e.target.value })}
                fullWidth
                variant="outlined"
                sx={INPUT_SX}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="caption"
                color="text.secondary"
                display="block"
                sx={{ mb: 0.5 }}
              >
                Hora de inicio
              </Typography>
              <TextField
                type="time"
                value={data.publishFromTime || ""}
                onChange={(e) => onChange({ publishFromTime: e.target.value })}
                fullWidth
                variant="outlined"
                sx={INPUT_SX}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          </Box>
        </Box>
        <Box>
          <Typography className={LABEL_CLASS} sx={{ mb: 1 }}>
            Mostrar hasta:
          </Typography>
          <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="caption"
                color="text.secondary"
                display="block"
                sx={{ mb: 0.5 }}
              >
                Fecha de fin
              </Typography>
              <TextField
                type="date"
                value={data.showUntilDate || ""}
                onChange={(e) => onChange({ showUntilDate: e.target.value })}
                fullWidth
                variant="outlined"
                sx={INPUT_SX}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="caption"
                color="text.secondary"
                display="block"
                sx={{ mb: 0.5 }}
              >
                Hora de fin
              </Typography>
              <TextField
                type="time"
                value={data.showUntilTime || ""}
                onChange={(e) => onChange({ showUntilTime: e.target.value })}
                fullWidth
                variant="outlined"
                sx={INPUT_SX}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    )}
    <Box sx={{ width: "100%", maxWidth: "570px" }}>
      <ImageArea
        label="Logo (Opcional)"
        value={data.logoUrl}
        onChange={(url) => onChange({ logoUrl: url })}
        onUpload={onUpload}
        onDelete={onDelete}
        emptyTitle="Arrastra o sube tu imagen"
        emptySubtitle="Aceptamos .gif, .jpg y .png"
        width="100%"
        height={170}
      />
    </Box>
  </Box>
);
