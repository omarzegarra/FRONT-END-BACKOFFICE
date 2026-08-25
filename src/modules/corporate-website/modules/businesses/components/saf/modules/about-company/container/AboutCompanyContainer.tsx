"use client";

import { Box } from "@mui/material";
import {
  CoverSectionContainer,
  AboutUsSectionContainer,
  DigitalPlatformsSectionContainer,
} from "../../../../shared";
import {
  getFondosInversionAdminPath,
  getFondosMutuosAdminPath,
} from "modules/corporate-website/modules/businesses/utils";
import type { SafAboutCompanyProps } from "../interfaces/AboutCompanyProps";

export interface SafAboutCompanyContainerProps extends SafAboutCompanyProps {
  abbreviation: string;
}

export const SafAboutCompanyContainer = ({
  abbreviation,
  companyId,
  data,
  onChange,
}: SafAboutCompanyContainerProps) => (
  <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 3 }}>
    <CoverSectionContainer companyId={companyId} data={data} onChange={onChange} />
    <AboutUsSectionContainer data={data} onChange={onChange} />
    <DigitalPlatformsSectionContainer
      abbreviation={abbreviation}
      companyId={companyId}
      data={data}
      onChange={onChange}
      getAdminPath={(id, abbr, index) =>
        index === 0
          ? getFondosInversionAdminPath(id, abbr)
          : getFondosMutuosAdminPath(id, abbr)
      }
      placeholders={["Fondos de Inversión", "Fondos Mutuos"]}
    />
  </Box>
);
