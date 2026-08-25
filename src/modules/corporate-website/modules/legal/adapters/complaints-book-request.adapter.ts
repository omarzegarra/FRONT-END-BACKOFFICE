import type { LegalSectionFormValues } from "../interfaces/LegalForm";

/** form → backend request body (save) */
export const mapComplaintsBookFormToRequest = (
  form: Pick<
    LegalSectionFormValues,
    | "title"
    | "description"
    | "note"
    | "buttonText"
    | "buttonUrl"
    | "confirmationTitle"
    | "confirmationText"
    | "destinationEmail"
  >,
) => {
  return {
    title: form.title,
    description: form.description,
    note: form.note,
    buttonText: form.buttonText,
    buttonUrl: form.buttonUrl,
    confirmationTitle: form.confirmationTitle,
    confirmationMessage: form.confirmationText,
    destinationEmail: form.destinationEmail,
  };
};
