"use client";

import { Box, Collapse, Typography, TextField } from "@mui/material";
import { ImageArea } from "modules/corporate-website/shared/ImageArea";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import { SectionHeader } from "../../../SectionHeader/SectionHeader";
import type { CoverSectionProps } from "../interfaces/CoverSectionProps";

const LABEL_CLASS = "text-sm font-medium text-gray-700 mb-1.5 ml-1";
const INPUT_SX = { "& .MuiOutlinedInput-root": { borderRadius: "12px" } };

export const CoverSection = ({
  data,
  onChange,
  onUpload,
  onDelete,
}: CoverSectionProps) => {
  const expansion = useSectionExpansion({ initialExpanded: true });
  if (!data) return null;

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <SectionHeader
        title="Portada"
        visible={data.portadaVisible}
        onVisibleChange={(v) => onChange({ portadaVisible: v })}
        isExpanded={expansion.isExpanded}
        onToggle={expansion.toggle}
      />
      <Collapse in={expansion.isExpanded}>
        <Box sx={{ py: 3, display: "flex", flexDirection: "column", gap: 3 }}>
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
            <Box>
              <Typography className={LABEL_CLASS}>Prefijo</Typography>
              <TextField
                placeholder="Prefijo"
                value={data.prefix}
                onChange={(e) => onChange({ prefix: e.target.value })}
                fullWidth
                variant="outlined"
                sx={INPUT_SX}
              />
            </Box>
            <Box>
              <Typography className={LABEL_CLASS}>Título</Typography>
              <TextField
                placeholder="Título"
                value={data.title}
                onChange={(e) => onChange({ title: e.target.value })}
                fullWidth
                variant="outlined"
                sx={INPUT_SX}
              />
            </Box>
          </Box>
          <Box sx={{ width: "100%", maxWidth: "400px" }}>
            <ImageArea
              label="Imagen"
              value={data.imageUrl}
              onChange={(url) => onChange({ imageUrl: url })}
              onUpload={onUpload}
              onDelete={onDelete}
              emptyTitle="Arrastra o selecciona la imagen"
              emptySubtitle=""
              width="100%"
              height={300}
            />
          </Box>
        </Box>
      </Collapse>
    </Box>
  );
};
