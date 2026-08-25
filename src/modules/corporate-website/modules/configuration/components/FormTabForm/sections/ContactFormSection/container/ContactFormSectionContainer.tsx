"use client";

import { Box, Collapse } from "@mui/material";
import { Controller } from "react-hook-form";
import { useSectionExpansion } from "modules/corporate-website/shared/hooks";
import { ContactFormInputs } from "../components/ContactFormInputs";
import type { ContactFormSectionProps } from "../interfaces/ContactFormSectionProps";
import { SectionHeader } from "modules/corporate-website/modules/businesses/components/shared";

export function ContactFormSectionContainer({
  control,
  nameConfig,
  onVisibilityChange,
}: ContactFormSectionProps) {
  const { isExpanded, toggle } = useSectionExpansion({ initialExpanded: true });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <Controller
        name={nameConfig.visible}
        control={control}
        render={({ field }) => (
          <SectionHeader
            title="Formulario de contacto por empresa"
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
          <ContactFormInputs
          control={control}
          nameConfig={nameConfig}
        />
        </Box>
      </Collapse>
    </Box>
  );
}
