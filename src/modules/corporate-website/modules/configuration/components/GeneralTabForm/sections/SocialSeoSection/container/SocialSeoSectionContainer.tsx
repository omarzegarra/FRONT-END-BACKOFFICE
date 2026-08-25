"use client";

import { Box, Collapse } from "@mui/material";
import { Controller } from "react-hook-form";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import { SocialSeoSectionProps } from "../interfaces/SocialSeoSectionProps";
import { SectionHeader } from "modules/corporate-website/modules/businesses/components/shared";
import { SocialSeoInputs } from "../components/SocialSeoInputs";

export function SocialSeoSectionContainer({
  control,
  nameConfig,
  onVisibilityChange,
}: SocialSeoSectionProps) {
  const { isExpanded, toggle } = useSectionExpansion({ initialExpanded: true });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <Controller
        name={nameConfig.visible}
        control={control}
        render={({ field }) => (
          <SectionHeader
            title="SEO"
            visible={!!field.value}
            onVisibleChange={(val) => {
              field.onChange(val);
              onVisibilityChange?.();
            }}
            isExpanded={isExpanded}
            onToggle={toggle}
          />
        )}
      />
      <Collapse in={isExpanded}>
        <Box className="py-6">
          <SocialSeoInputs control={control} nameConfig={nameConfig} />
        </Box>
      </Collapse>
    </Box>
  );
}
