import type { ConfigurationSectionFormValues } from "../interfaces/ConfigurationForm";
import type {
  ApiContactForm,
  ApiWorkWithUsForm,
  ApiFormsSettingsCombinedResponse,
} from "../types/forms-settings-api.types";
import { FORMS_COMPANY_ID_TO_KEY } from "../types/forms-settings-api.types";

function toStr(v: string | null | undefined): string {
  return v != null ? String(v).trim() : "";
}

export const mapFormsSettingsResponseToForm = (
  response: ApiFormsSettingsCombinedResponse | null,
): ConfigurationSectionFormValues => {
  if (!response?.contact?.data) {
    return getDefaultFormValues();
  }

  const d = response.contact.data;
  const cf: Partial<ApiContactForm> = d.contactForm ?? {};
  const wf: Partial<ApiWorkWithUsForm> = response.workWithUs?.data ?? {};
  const cr: any = response.coril?.data ?? {};

  const companyKey =
    (d.companyId && FORMS_COMPANY_ID_TO_KEY[d.companyId]) || "sab";

  return {
    contactFormVisible: cf.isVisible ?? true,
    contactCompany: companyKey,
    contactTitle: toStr(cf.title),
    contactPhone: toStr(cf.phone),
    contactWhatsapp: toStr(cf.whatsapp),
    contactAddress: toStr(cf.address),
    contactButtonText: toStr(cf.buttonText),
    contactConfirmTitle: toStr(cf.confirmationTitle),
    contactConfirmText: toStr(cf.confirmationMessage),
    contactEmails: Array.isArray(cf.destinationEmails) && cf.destinationEmails.length > 0
      ? cf.destinationEmails.map(toStr).filter((e) => e.length > 0)
      : [""],
    workFormVisible: wf.isVisible ?? true,
    workFormId: wf.id,
    workTitle: toStr(wf.title),
    workDescription: toStr(wf.description),
    workButtonText: toStr(wf.submitButtonText),
    workButtonUrl: toStr(wf.buttonUrl),
    workImage: wf.imageUrl ?? null,
    corilFormVisible: cr.contactFormVisible ?? true,
    corilLogoVisible: cr.logoVisible ?? true,
    corilLogoUrl: cr.logoUrl ?? "grupo-coril-logo.webp",
  };
};

function getDefaultFormValues(): ConfigurationSectionFormValues {
  return {
    contactFormVisible: true,
    contactCompany: "",
    contactTitle: "",
    contactPhone: "",
    contactWhatsapp: "",
    contactAddress: "",
    contactButtonText: "",
    contactConfirmTitle: "",
    contactConfirmText: "",
    contactEmails: [""],
    workFormVisible: true,
    workFormId: undefined,
    workTitle: "",
    workDescription: "",
    workButtonText: "",
    workButtonUrl: "",
    workImage: null,
    corilFormVisible: true,
    corilLogoVisible: true,
    corilLogoUrl: "grupo-coril-logo.webp",
  };
}
