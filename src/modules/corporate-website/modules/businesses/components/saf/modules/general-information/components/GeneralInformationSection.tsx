"use client";

import { Box } from "@mui/material";
import { CompanyDataSection } from "./company-data/components/CompanyDataSection";
import { MyAccountSection } from "./my-account/components/MyAccountSection";
import { BecomeClientSection } from "./become-client/components/BecomeClientSection";
import { WhatsappSection } from "./whatsapp/components/WhatsappSection";
import type { GeneralInformationSectionProps } from "../interfaces/GeneralInformationSectionProps";

export const GeneralInformationSection = ({
  businesses,
  companyId,
  data,
  onChange,
  onLogoUpload,
  onLogoDelete,
  onMessageImageUpload,
  onMessageImageDelete,
}: GeneralInformationSectionProps) => (
  <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 3 }}>
    <CompanyDataSection
      businesses={businesses}
      companyId={companyId}
      data={data}
      onChange={onChange}
      onUpload={onLogoUpload}
      onDelete={onLogoDelete}
    />
    <MyAccountSection data={data} onChange={onChange} />
    <BecomeClientSection data={data} onChange={onChange} />
    <WhatsappSection data={data} onChange={onChange} />
  </Box>
);
