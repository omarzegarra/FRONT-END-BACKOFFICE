"use client";

import { Box, Collapse } from "@mui/material";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import { ColorsInputs } from "../components/ColorsInputs";
import { ColorsSectionProps } from "../interfaces/ColorsSectionProps";
import { SectionHeader } from "modules/corporate-website/modules/businesses/components/shared";

export function ColorsSectionContainer({
  control,
  nameConfig,
}: ColorsSectionProps) {
  const { isExpanded, toggle } = useSectionExpansion({ initialExpanded: true });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <SectionHeader
        title="Colores"
        isExpanded={isExpanded}
        onToggle={toggle}
      />
      <Collapse in={isExpanded}>
        <Box className="py-6 px-6">
          <ColorsInputs control={control} nameConfig={nameConfig} />
        </Box>
      </Collapse>
    </Box>
  );
}
