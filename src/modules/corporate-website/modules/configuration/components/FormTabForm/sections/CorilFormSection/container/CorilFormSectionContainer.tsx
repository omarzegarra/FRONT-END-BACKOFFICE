"use client";

import { Box, Collapse } from "@mui/material";
import { Controller } from "react-hook-form";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import { CorilFormInputs } from "../components/CorilFormInputs";
import type { CorilFormSectionProps } from "../interfaces/CorilFormSectionProps";
import { SectionHeader } from "modules/corporate-website/modules/businesses/components/shared";

export function CorilFormSectionContainer({
  control,
  nameConfig,
  onUpload,
  onDelete,
  onVisibilityChange,
}: CorilFormSectionProps) {
  const { isExpanded, toggle } = useSectionExpansion({ initialExpanded: true });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <Controller
        name={nameConfig.visible}
        control={control}
        render={({ field }) => (
          <SectionHeader
            title="Formulario de contacto Coril"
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
          <CorilFormInputs
            control={control}
            nameConfig={nameConfig}
            onUpload={onUpload}
            onDelete={onDelete}
          />
        </Box>
      </Collapse>
    </Box>
  );
}
