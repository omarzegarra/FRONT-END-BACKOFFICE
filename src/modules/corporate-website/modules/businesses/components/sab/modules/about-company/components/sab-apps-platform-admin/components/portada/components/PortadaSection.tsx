"use client";

import { Box, Collapse, Typography, TextField } from "@mui/material";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import { ImageArea } from "modules/corporate-website/shared/ImageArea";
import { SectionHeader } from "modules/corporate-website/modules/businesses/components/shared";
import type { PortadaSectionProps } from "../interfaces/PortadaSectionProps";

const LABEL_CLASS = "text-sm font-medium text-gray-700 mb-1 ml-1";
const INPUT_SX = { "& .MuiOutlinedInput-root": { borderRadius: "12px" } };

const IMAGE_EMPTY = "Arrastra o selecciona la imagen";

export function PortadaSection({
  cover,
  onPatch,
  onVisibilityChangePatch,
  onUpload,
  onDelete,
}: PortadaSectionProps) {
  const expansion = useSectionExpansion({ initialExpanded: true });
  const handleHeaderVisibleChange = (v: boolean) => {
    if (onVisibilityChangePatch) {
      onVisibilityChangePatch({ cover: { visible: v } });
    } else {
      onPatch({ cover: { visible: v } });
    }
  };

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <SectionHeader
        title="Portada"
        visible={cover.visible}
        onVisibleChange={handleHeaderVisibleChange}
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
          <ImageArea
            label="Imagen"
            value={cover.imageUrl}
            onChange={(url) => onPatch({ cover: { imageUrl: url } })}
            onUpload={onUpload}
            onDelete={onDelete}
            emptyTitle={IMAGE_EMPTY}
            emptySubtitle="Aceptamos .gif, .jpg y .png"
            height={420}
          />
          <ImageArea
            label="Subir imagen"
            value={cover.logoImageUrl ?? null}
            onChange={(url) => onPatch({ cover: { logoImageUrl: url } })}
            onUpload={onUpload}
            onDelete={onDelete}
            emptyTitle={IMAGE_EMPTY}
            emptySubtitle="Aceptamos .gif, .jpg y .png"
            width={400}
            height={140}
          />
          <Box>
            <Typography className={LABEL_CLASS}>Descripción</Typography>
            <TextField
              placeholder="Descripción"
              value={cover.description}
              onChange={(e) =>
                onPatch({ cover: { description: e.target.value } })
              }
              fullWidth
              variant="outlined"
              multiline
              rows={2}
              sx={INPUT_SX}
            />
          </Box>
        </Box>
      </Collapse>
    </Box>
  );
}
