import { LegalSectionFormValues } from "../interfaces/LegalForm";

export const mapTermsAndConditionsFormToRequest = (
  form: Pick<LegalSectionFormValues, "title" | "subtitle" | "content">,
): { title: string; subtitle: string; content: string } => ({
  title: form.title ?? "",
  subtitle: form.subtitle ?? "",
  content: form.content ?? "",
});
