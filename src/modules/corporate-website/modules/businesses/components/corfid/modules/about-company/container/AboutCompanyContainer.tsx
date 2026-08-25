"use client";

import { Box } from "@mui/material";
import {
  CoverSectionContainer,
  AboutUsSectionContainer,
} from "../../../../shared";
import type { CorfidAboutCompanyProps } from "../interfaces/AboutCompanyProps";

export const CorfidAboutCompanyContainer = ({
  companyId,
  data,
  onChange,
}: CorfidAboutCompanyProps) => (
  <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 3 }}>
    <CoverSectionContainer companyId={companyId} data={data} onChange={onChange} />
    <AboutUsSectionContainer data={data} onChange={onChange} />
  </Box>
);
