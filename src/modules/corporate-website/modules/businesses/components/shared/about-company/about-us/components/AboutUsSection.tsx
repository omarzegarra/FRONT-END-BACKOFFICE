"use client";

import { Box, Collapse, Typography, TextField } from "@mui/material";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import { SectionHeader } from "../../../SectionHeader/SectionHeader";
import type { AboutUsSectionProps } from "../interfaces/AboutUsSectionProps";

const LABEL_CLASS = "text-sm font-medium text-gray-700 mb-1.5 ml-1";
const INPUT_SX = { "& .MuiOutlinedInput-root": { borderRadius: "12px" } };

export const AboutUsSection = ({ data, onChange }: AboutUsSectionProps) => {
  const expansion = useSectionExpansion({ initialExpanded: true });
  if (!data) return null;

  const updateIndicator = (index: number, field: "indicator" | "value", value: string) => {
    const next = data.nosotrosIndicators.map((item, i) =>
      i === index ? { ...item, [field]: value } : item,
    );
    onChange({ nosotrosIndicators: next });
  };

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <SectionHeader
        title="Nosotros"
        visible={data.nosotrosVisible}
        onVisibleChange={(v) => onChange({ nosotrosVisible: v })}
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
                value={data.nosotrosPrefix}
                onChange={(e) => onChange({ nosotrosPrefix: e.target.value })}
                fullWidth
                variant="outlined"
                sx={INPUT_SX}
              />
            </Box>
            <Box>
              <Typography className={LABEL_CLASS}>Título</Typography>
              <TextField
                placeholder="Título"
                value={data.nosotrosTitle}
                onChange={(e) => onChange({ nosotrosTitle: e.target.value })}
                fullWidth
                variant="outlined"
                sx={INPUT_SX}
              />
            </Box>
          </Box>
          <Box>
            <Typography className={LABEL_CLASS}>Descripción</Typography>
            <TextField
              placeholder="Descripción"
              value={data.nosotrosDescription}
              onChange={(e) => onChange({ nosotrosDescription: e.target.value })}
              fullWidth
              variant="outlined"
              multiline
              rows={4}
              sx={INPUT_SX}
            />
          </Box>
          {data.nosotrosIndicators.map((item, index) => (
            <Box key={index} sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
              <Box>
                <Typography className={LABEL_CLASS}>Indicador</Typography>
                <TextField
                  placeholder="Indicador"
                  value={item.indicator}
                  onChange={(e) => updateIndicator(index, "indicator", e.target.value)}
                  fullWidth
                  variant="outlined"
                  sx={INPUT_SX}
                />
              </Box>
              <Box>
                <Typography className={LABEL_CLASS}>Valor</Typography>
                <TextField
                  placeholder="Valor"
                  value={item.value}
                  onChange={(e) => updateIndicator(index, "value", e.target.value)}
                  fullWidth
                  variant="outlined"
                  sx={INPUT_SX}
                />
              </Box>
            </Box>
          ))}
        </Box>
      </Collapse>
    </Box>
  );
};
