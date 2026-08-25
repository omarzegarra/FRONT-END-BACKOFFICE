"use client";

import { Box } from "@mui/material";
import {
  CoverSectionContainer,
  AboutUsSectionContainer,
  DigitalPlatformsSectionContainer,
} from "../../../../shared";
import type { AboutCompanyProps } from "../interfaces/AboutCompanyProps";

export const AboutCompanyContainer = ({
  abbreviation,
  companyId,
  data,
  onChange,
}: AboutCompanyProps) => (
  <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 3 }}>
    <CoverSectionContainer companyId={companyId} data={data} onChange={onChange} />
    <AboutUsSectionContainer data={data} onChange={onChange} />
    <DigitalPlatformsSectionContainer
      abbreviation={abbreviation}
      companyId={companyId}
      data={data}
      onChange={onChange}
    />
  </Box>
);
