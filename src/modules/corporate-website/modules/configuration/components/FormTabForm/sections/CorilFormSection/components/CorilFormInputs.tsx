"use client";

import { Box, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import { CustomSwitch } from "modules/corporate-website/shared/CustomSwitch";
import { ImageArea } from "modules/corporate-website/shared/ImageArea";
import type { CorilFormSectionProps } from "../interfaces/CorilFormSectionProps";

const LABEL_CLASS = "text-sm font-medium text-slate-700 mb-1 ml-1";

export function CorilFormInputs({
  control,
  nameConfig,
  onUpload,
  onDelete,
}: CorilFormSectionProps) {
  return (
    <Box className="flex flex-col gap-4">
      <Box>
        <Typography className={LABEL_CLASS}>Logo Corporativo</Typography>
        <ImageArea
          label=""
          name={nameConfig.logoUrl}
          control={control}
          onUpload={onUpload}
          onDelete={onDelete}
          width={500}
          height={300}
        />
      </Box>
    </Box>
  );
}
