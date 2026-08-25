"use client";

import { Box, Typography } from "@mui/material";
import { ImageArea } from "modules/corporate-website/shared/ImageArea";
import type { CorporateDataSectionProps } from "../interfaces/CorporateDataSectionProps";

const LABEL_CLASS = "text-sm font-medium text-slate-700 mb-1 ml-1";

export function CorporateDataInputs({
  control,
  nameConfig,
  onUpload,
  onDelete,
}: CorporateDataSectionProps) {
  return (
    <Box className="flex flex-col gap-6">
      <Box>
        <Typography sx={{ fontWeight: 450, color: "#1e293b", mb: 1.5 }}>
          Logo
        </Typography>
        <Box display="flex" gap={2} flexDirection={{ xs: "column", sm: "row" }}>
          <Box flex={1} minWidth={0}>
            <Typography className={LABEL_CLASS}>Subir logo header</Typography>
            <ImageArea
              label=""
              name={nameConfig.headerLogo}
              control={control}
              width="100%"
              height={200}
              onUpload={onUpload}
              onDelete={onDelete}
            />
          </Box>
          <Box flex={1} minWidth={0}>
            <Typography className={LABEL_CLASS}>Subir logo footer</Typography>
            <ImageArea
              label=""
              name={nameConfig.footerLogo}
              control={control}
              width="100%"
              height={200}
              onUpload={onUpload}
              onDelete={onDelete}
            />
          </Box>
        </Box>
      </Box>

      <Box>
        <Typography sx={{ fontWeight: 450, color: "#1e293b", mb: 1.5 }}>
          Favicon
        </Typography>
        <Box sx={{ width: 120, height: 120 }}>
          <ImageArea
            label=""
            name={nameConfig.favicon}
            control={control}
            width={150}
            height={120}
            emptySubtitle=""
            onUpload={onUpload}
            onDelete={onDelete}
          />
        </Box>
      </Box>
    </Box>
  );
}
