"use client";

import { Box, Collapse, Typography, TextField } from "@mui/material";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import { ImageArea } from "modules/corporate-website/shared/ImageArea";
import { SectionHeader } from "modules/corporate-website/modules/businesses/components/shared";
import type { CtaSectionProps } from "../interfaces/CtaSectionProps";

const LABEL_CLASS = "text-sm font-medium text-gray-700 mb-1 ml-1";
const INPUT_SX = { "& .MuiOutlinedInput-root": { borderRadius: "12px" } };

export function CtaSection({
  ctaConfig,
  onCtaChange,
  onVisibilityChangePatch,
  onUpload,
  onDelete,
}: CtaSectionProps) {
  const expansion = useSectionExpansion({ initialExpanded: true });
  const { visible, title, description, buttonText, imageUrl } = ctaConfig;
  const handleVisibleChange = (v: boolean) => {
    if (onVisibilityChangePatch) {
      onVisibilityChangePatch({ cta: { visible: v } });
    } else {
      onCtaChange({ visible: v });
    }
  };

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <SectionHeader
        title="Sección CTA"
        visible={visible}
        onVisibleChange={handleVisibleChange}
        isExpanded={expansion.isExpanded}
        onToggle={expansion.toggle}
      />
      <Collapse in={expansion.isExpanded}>
        <Box
          sx={{
            py: 3,
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          <Box>
            <Typography className={LABEL_CLASS}>Título</Typography>
            <TextField
              placeholder="Título"
              value={title}
              onChange={(e) => onCtaChange({ title: e.target.value })}
              fullWidth
              variant="outlined"
              sx={INPUT_SX}
            />
          </Box>
          <Box>
            <Typography className={LABEL_CLASS}>Descripción</Typography>
            <TextField
              placeholder="Descripción"
              value={description}
              onChange={(e) => onCtaChange({ description: e.target.value })}
              fullWidth
              variant="outlined"
              multiline
              rows={3}
              sx={INPUT_SX}
            />
          </Box>
          <Box>
            <Typography className={LABEL_CLASS}>Texto del botón</Typography>
            <TextField
              placeholder="Texto del botón"
              value={buttonText}
              onChange={(e) => onCtaChange({ buttonText: e.target.value })}
              fullWidth
              variant="outlined"
              sx={INPUT_SX}
            />
          </Box>
          <Box>
            <Typography className={LABEL_CLASS}>URL de registro</Typography>
            <TextField
              placeholder="URL de registro"
              value={ctaConfig.registrationUrl}
              onChange={(e) => onCtaChange({ registrationUrl: e.target.value })}
              fullWidth
              variant="outlined"
              sx={INPUT_SX}
            />
          </Box>
          <Box>
            <Typography className={LABEL_CLASS}>
              URL de inicio de sesión
            </Typography>
            <TextField
              placeholder="URL de inicio de sesión"
              value={ctaConfig.loginUrl}
              onChange={(e) => onCtaChange({ loginUrl: e.target.value })}
              fullWidth
              variant="outlined"
              sx={INPUT_SX}
            />
          </Box>
          <ImageArea
            label="Imagen"
            value={imageUrl}
            onChange={(url) => onCtaChange({ imageUrl: url })}
            onUpload={onUpload}
            onDelete={onDelete}
            emptyTitle="Arrastra o selecciona la imagen"
            emptySubtitle="Aceptamos .gif, .jpg y .png"
            width={420}
            height={400}
          />
        </Box>
      </Collapse>
    </Box>
  );
}
