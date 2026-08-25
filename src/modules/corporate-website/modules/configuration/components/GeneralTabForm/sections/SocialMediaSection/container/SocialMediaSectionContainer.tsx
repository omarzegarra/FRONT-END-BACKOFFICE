"use client";

import { Box, Collapse } from "@mui/material";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import { SocialMediaInputs } from "../components/SocialMediaInputs";
import { SocialMediaSectionProps } from "../interfaces/SocialMediaSectionProps";
import { SectionHeader } from "modules/corporate-website/modules/businesses/components/shared";

export function SocialMediaSectionContainer({
  control,
  nameConfig,
}: SocialMediaSectionProps) {
  const { isExpanded, toggle } = useSectionExpansion({ initialExpanded: true });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <SectionHeader
        title="Redes sociales"
        isExpanded={isExpanded}
        onToggle={toggle}
      />
      <Collapse in={isExpanded}>
        <Box className="py-6 px-6">
          <SocialMediaInputs control={control} nameConfig={nameConfig} />
        </Box>
      </Collapse>
    </Box>
  );
}
