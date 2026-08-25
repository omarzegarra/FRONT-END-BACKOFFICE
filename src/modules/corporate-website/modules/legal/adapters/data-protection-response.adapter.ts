import { LegalSectionFormValues } from "../interfaces/LegalForm";
import type { ApiDataProtectionResponse } from "../types/data-protection-api.types";

function toStr(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return String(value);
}

export const mapDataProtectionResponseToForm = (
  response: ApiDataProtectionResponse | null,
): LegalSectionFormValues => {
  if (!response?.data) {
    return { title: "", content: "" };
  }
  const d = response.data;
  return {
    title: toStr(d.title),
    content: toStr(d.content),
  };
};
