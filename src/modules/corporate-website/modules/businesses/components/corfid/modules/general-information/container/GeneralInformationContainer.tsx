"use client";

import type { BusinessProfileGeneralInfo } from "modules/corporate-website/modules/businesses/interfaces/BusinessProfile";
import { GeneralInformationContainer as SharedGeneralInformationContainer } from "modules/corporate-website/modules/businesses/components/shared/general-information";
import { GeneralInformationProps } from "../interfaces/GeneralInformationProps";

export const GeneralInformationContainer = ({
  companyId,
  data,
  onChange,
}: GeneralInformationProps) => (
  <SharedGeneralInformationContainer
    companyId={companyId}
    data={data}
    onChange={onChange}
    showWhistleblowingChannel
  />
);
