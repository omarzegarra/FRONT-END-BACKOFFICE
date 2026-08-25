import type { ApiGeneralInfoData } from "../types/general-info-api.types";
import type { BusinessProfileGeneralInfo } from "../interfaces/BusinessProfile";
import { getFileUrl } from "../../../services/files.service";

function toStr(v: string | null | undefined): string {
  return v != null ? String(v).trim() : "";
}
function toUrl(v: string | null | undefined): string | null {
  const s = toStr(v);
  return s ? getFileUrl(s) : null;
}

export function mapGeneralInfoResponseToSection(
  api: ApiGeneralInfoData | null | undefined,
): BusinessProfileGeneralInfo {
  if (!api) {
    return {
      companyName: "",
      abbreviation: "",
      sortOrder: 0,
      primaryColor: "",
      clientRegistrationButtonActive: false,
      clientRegistrationButtonLink: "",
      myAccountButtonActive: false,
      myAccountButtonLink: "",
      colorLogoUrl: null,
      whatsappActive: false,
      whatsappNumber: "",
    };
  }

  return {
    companyName: toStr(api.companyName),
    abbreviation: toStr(api.companyShortName),
    sortOrder: api.sortOrder ?? 0,
    primaryColor: toStr(api.primaryColor),
    clientRegistrationButtonActive: api.becomeCustomerButtonActive ?? false,
    clientRegistrationButtonLink: toStr(api.becomeCustomerButtonUrl),
    myAccountButtonActive: api.accountButtonActive ?? false,
    myAccountButtonLink: toStr(api.accountButtonUrl),
    whistleblowingChannelButtonActive: api.complaintsChannelActive ?? false,
    whistleblowingChannelButtonLink: toStr(api.complaintsChannelUrl),
    colorLogoUrl: toUrl(api.colorLogoUrl),
    clientRegistrationPersonaButtonActive:
      api.becomeCustomerPersonActive ?? false,
    clientRegistrationPersonaButtonLink: toStr(api.becomeCustomerPersonUrl),
    clientRegistrationCompanyButtonActive:
      api.becomeCustomerCompanyActive ?? false,
    clientRegistrationCompanyButtonLink: toStr(api.becomeCustomerCompanyUrl),
    whatsappActive: api.whatsappActive ?? false,
    whatsappNumber: toStr(api.whatsappNumber),
  };
}
