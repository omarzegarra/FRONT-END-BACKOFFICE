"use client";

import { Box, Collapse } from "@mui/material";
import { Controller } from "react-hook-form";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import { WorkFormInputs } from "../components/WorkFormInputs";
import type { WorkFormSectionProps } from "../interfaces/WorkFormSectionProps";
import { SectionHeader } from "modules/corporate-website/modules/businesses/components/shared";

export function WorkFormSectionContainer({
  control,
  nameConfig,
  onUpload,
  onDelete,
  onVisibilityChange,
}: WorkFormSectionProps) {
  const { isExpanded, toggle } = useSectionExpansion({ initialExpanded: true });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <Controller
        name={nameConfig.visible}
        control={control}
        render={({ field }) => (
          <SectionHeader
            title="Formulario de Trabaja con nosotros"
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
          <WorkFormInputs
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
