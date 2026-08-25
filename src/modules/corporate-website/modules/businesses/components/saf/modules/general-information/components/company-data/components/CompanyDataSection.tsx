"use client";

import { Box, TextField, Typography } from "@mui/material";
import { ImageArea } from "modules/corporate-website/shared/ImageArea";
import { ColorPicker } from "modules/corporate-website/shared/ColorPicker";
import type { CompanyDataSectionProps } from "../interfaces/CompanyDataSectionProps";

const LABEL_CLASS = "text-sm font-medium text-gray-700 mb-1.5 ml-1";
const INPUT_SX = { "& .MuiOutlinedInput-root": { borderRadius: "12px" } };

export const CompanyDataSection = ({
  businesses,
  companyId,
  data,
  onChange,
  onUpload,
  onDelete,
}: CompanyDataSectionProps) => {
  const currentOccupant = businesses.find(
    (b) => b.order === data.sortOrder && b.id !== companyId,
  );

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
        <Box>
          <Typography className={LABEL_CLASS}>Nombre de empresa</Typography>
          <TextField
            placeholder="Nombre de empresa"
            value={data.companyName}
            onChange={(e) => onChange({ companyName: e.target.value })}
            fullWidth
            variant="outlined"
            sx={INPUT_SX}
          />
        </Box>
        <Box>
          <Typography className={LABEL_CLASS}>Abreviatura</Typography>
          <TextField
            placeholder="Abreviatura"
            value={data.abbreviation}
            onChange={(e) => onChange({ abbreviation: e.target.value })}
            fullWidth
            variant="outlined"
            sx={INPUT_SX}
          />
        </Box>
        <Box>
          <Typography className={LABEL_CLASS}>Color primario</Typography>
          <ColorPicker
            placeholder="Color primario"
            value={data.primaryColor}
            onChange={(e) => onChange({ primaryColor: e.target.value })}
            fullWidth
            variant="outlined"
            sx={INPUT_SX}
          />
        </Box>
        <Box>
          <Typography className={LABEL_CLASS}>Ordenamiento</Typography>
          <TextField
            placeholder="Ordenamiento"
            type="number"
            value={data.sortOrder}
            onChange={(e) => onChange({ sortOrder: Number(e.target.value) })}
            fullWidth
            variant="outlined"
            sx={INPUT_SX}
            error={!!currentOccupant}
            helperText={
              currentOccupant
                ? `Posición ocupada por: ${currentOccupant.name} (Se intercambiarán al guardar)`
                : ""
            }
          />
        </Box>
      </Box>
      <ImageArea
        label="Subir logo a color"
        value={data.colorLogoUrl}
        onChange={(url) => onChange({ colorLogoUrl: url })}
        onUpload={onUpload}
        onDelete={onDelete}
        emptyTitle="Arrastra o selecciona el logo"
        emptySubtitle=""
        width={350}
        height={150}
      />
    </Box>
  );
};
