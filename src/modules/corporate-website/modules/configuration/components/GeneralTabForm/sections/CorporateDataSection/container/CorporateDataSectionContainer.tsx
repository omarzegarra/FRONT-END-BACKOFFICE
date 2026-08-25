"use client";

import { Box, Collapse } from "@mui/material";
import { Controller } from "react-hook-form";
import {
  useSectionExpansion,
  useFileUpload,
} from "modules/corporate-website/shared/hooks";
import { CorporateDataInputs } from "../components/CorporateDataInputs";
import { CorporateDataSectionProps } from "../interfaces/CorporateDataSectionProps";
import { SectionHeader } from "modules/corporate-website/modules/businesses/components/shared";

export function CorporateDataSectionContainer({
  control,
  nameConfig,
  onVisibilityChange,
}: CorporateDataSectionProps) {
  const { isExpanded, toggle } = useSectionExpansion({ initialExpanded: true });
  const { onUpload, onDelete } = useFileUpload({
    prefix: "configuration-general",
    successMessage: "Imagen subida correctamente al servidor",
    deleteSuccessMessage: "Imagen eliminada correctamente del servidor",
  });

  return (
    <Box className="bg-white rounded-xl overflow-hidden">
      <Controller
        name={nameConfig.visible}
        control={control}
        render={({ field }) => (
          <SectionHeader
            title="Datos corporativos generales"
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
          <CorporateDataInputs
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
