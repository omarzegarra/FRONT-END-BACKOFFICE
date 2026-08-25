"use client";

import { Box } from "@mui/material";
import {
  CoverSectionContainer,
  AboutUsSectionContainer,
} from "../../../../shared";
import type { StAboutCompanyProps } from "../interfaces/AboutCompanyProps";

export const StAboutCompanyContainer = ({
  companyId,
  data,
  onChange,
}: StAboutCompanyProps) => (
  <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 3 }}>
    <CoverSectionContainer companyId={companyId} data={data} onChange={onChange} />
    <AboutUsSectionContainer data={data} onChange={onChange} />
  </Box>
);
