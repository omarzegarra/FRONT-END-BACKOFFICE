import { LegalSectionFormValues } from "../interfaces/LegalForm";
import type { ApiTermsAndConditionsResponse } from "../types/terms-and-conditions-api.types";

function toStr(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return String(value);
}

export const mapTermsAndConditionsResponseToForm = (
  response: ApiTermsAndConditionsResponse | null,
): LegalSectionFormValues => {
  if (!response?.data) {
    return { title: "", subtitle: "", content: "" };
  }
  const d = response.data;
  return {
    title: toStr(d.title),
    subtitle: toStr(d.subtitle),
    content: toStr(d.content),
  };
};
