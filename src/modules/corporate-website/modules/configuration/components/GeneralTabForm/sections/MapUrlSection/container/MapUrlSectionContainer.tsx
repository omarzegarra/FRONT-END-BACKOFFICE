"use client";

import { Box, Collapse } from "@mui/material";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import { SectionHeader } from "modules/corporate-website/modules/businesses/components/shared";
import { MapUrlInputs } from "../components/MapUrlInputs";
import type { MapUrlSectionProps } from "../interfaces/MapUrlSectionProps";

export function MapUrlSectionContainer({ control, nameConfig }: MapUrlSectionProps) {
  const { isExpanded, toggle } = useSectionExpansion({ initialExpanded: true });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <SectionHeader
        title="Mapa de la empresa"
        isExpanded={isExpanded}
        onToggle={toggle}
      />
      <Collapse in={isExpanded}>
        <Box className="py-6">
          <MapUrlInputs control={control} nameConfig={nameConfig} />
        </Box>
      </Collapse>
    </Box>
  );
}
