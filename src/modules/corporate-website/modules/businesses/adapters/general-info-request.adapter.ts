import type { ApiGeneralInfoData } from "../types/general-info-api.types";
import type { BusinessProfileGeneralInfo } from "../interfaces/BusinessProfile";
import { getFileNameFromUrl } from "../../../services/files.service";

function toStr(v: string | null | undefined): string {
  return v != null ? String(v).trim() : "";
}
function toFileName(v: string | null | undefined): string {
  const s = toStr(v);
  return s ? getFileNameFromUrl(s) : "";
}

export function mapSectionToGeneralInfoRequest(
  section: BusinessProfileGeneralInfo,
  companyId: number,
): ApiGeneralInfoData {
  return {
    companyId,
    companyName: toStr(section.companyName),
    companyShortName: toStr(section.abbreviation),
    sortOrder: Number(section.sortOrder) || 0,
    primaryColor: toStr(section.primaryColor),
    colorLogoUrl: section.colorLogoUrl
      ? toFileName(section.colorLogoUrl) || section.colorLogoUrl
      : null,
    accountButtonActive: section.myAccountButtonActive ?? false,
    accountButtonUrl: toStr(section.myAccountButtonLink),
    becomeCustomerButtonActive: section.clientRegistrationButtonActive ?? false,
    becomeCustomerButtonUrl: toStr(section.clientRegistrationButtonLink),
    becomeCustomerPersonActive:
      section.clientRegistrationPersonaButtonActive ?? false,
    becomeCustomerPersonUrl: toStr(section.clientRegistrationPersonaButtonLink),
    becomeCustomerCompanyActive:
      section.clientRegistrationCompanyButtonActive ?? false,
    becomeCustomerCompanyUrl: toStr(
      section.clientRegistrationCompanyButtonLink,
    ),
    complaintsChannelActive: section.whistleblowingChannelButtonActive ?? false,
    complaintsChannelUrl: toStr(section.whistleblowingChannelButtonLink),
    whatsappActive: section.whatsappActive ?? false,
    whatsappNumber: toStr(section.whatsappNumber),
  };
}
