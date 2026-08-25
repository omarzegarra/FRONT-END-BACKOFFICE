import type {
  ApiFormsSettingsData,
  ApiWorkWithUsForm,
  ApiGrupoCorilForm,
} from "../types/forms-settings-api.types";
import { FORMS_COMPANY_KEY_TO_ID } from "../types/forms-settings-api.types";
import type { ConfigurationSectionFormValues } from "../interfaces/ConfigurationForm";

function toStr(v: string | null | undefined): string {
  return v != null ? String(v).trim() : "";
}
function toUrl(v: string | null | undefined): string | null {
  const s = toStr(v);
  return s || null;
}

function getCompanyIdFromFormCompany(company: unknown): number {
  const key = String(company || "").toLowerCase();
  return FORMS_COMPANY_KEY_TO_ID[key] ?? 1;
}

function getCompanyNameFromKey(company: unknown): string {
  const key = String(company || "").toLowerCase();
  switch (key) {
    case "sab":
      return "Sociedad Agente de Bolsa";
    case "saf":
      return "Sociedad Administradora de Fondos";
    case "st":
      return "Sociedad Titulizadora";
    case "corfi":
    case "corfid":
      return "Corporación Fiduciaria";
    default:
      return "Coril";
  }
}

export const mapContactFormsSettingsFormToRequest = (
  form: ConfigurationSectionFormValues,
): ApiFormsSettingsData => {
  const companyId = getCompanyIdFromFormCompany(form.contactCompany);
  const companyName = getCompanyNameFromKey(form.contactCompany);

  return {
    companyId,
    contactForm: {
      isVisible: !!form.contactFormVisible,
      companyName,
      title: toStr(form.contactTitle),
      phone: toStr(form.contactPhone),
      whatsapp: toStr(form.contactWhatsapp),
      address: toStr(form.contactAddress),
      buttonText: toStr(form.contactButtonText),
      confirmationTitle: toStr(form.contactConfirmTitle),
      confirmationMessage: toStr(form.contactConfirmText),
      destinationEmails: ((form.contactEmails as string[]) ?? []).map(toStr).filter((e) => e.length > 0),
    },
  };
};

export const mapWorkWithUsFormToRequest = (
  form: ConfigurationSectionFormValues,
): ApiWorkWithUsForm => {
  const payload: Omit<ApiWorkWithUsForm, "id"> = {
    isVisible: !!form.workFormVisible,
    title: toStr(form.workTitle),
    description: toStr(form.workDescription),
    submitButtonText: toStr(form.workButtonText),
    buttonUrl: toStr(form.workButtonUrl),
    imageUrl: toUrl(form.workImage),
  };

  return payload;
};

export const mapCorilFormToRequest = (
  form: ConfigurationSectionFormValues,
): ApiGrupoCorilForm => {
  return {
    contactFormVisible: !!form.corilFormVisible,
    logoVisible: !!form.corilLogoVisible,
    logoUrl: toStr(form.corilLogoUrl) || "grupo-coril-logo.webp",
  };
};
