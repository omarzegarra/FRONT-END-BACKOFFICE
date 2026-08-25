import type { LegalSectionFormValues } from "../interfaces/LegalForm";
import type { ApiComplaintsBookResponse } from "../types/complaints-book-api.types";

function toStr(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return String(value);
}

/** API response (GET complaints-book) → form */
export const mapComplaintsBookResponseToForm = (
  response: ApiComplaintsBookResponse | null,
): LegalSectionFormValues => {
  if (!response?.data || response.data.length === 0) {
    return {
      title: "",
      description: "",
      note: "",
      buttonText: "",
      buttonUrl: "",
      confirmationTitle: "",
      confirmationText: "",
      destinationEmail: "",
      content: "",
    };
  }

  const d = response.data[0];
  return {
    title: toStr(d.title),
    description: toStr(d.description),
    note: toStr(d.note),
    buttonText: toStr(d.buttonText),
    buttonUrl: toStr(d.buttonUrl),
    confirmationTitle: toStr(d.confirmationTitle),
    confirmationText: toStr(d.confirmationMessage),
    destinationEmail: toStr(d.destinationEmail),
    content: "",
  };
};
