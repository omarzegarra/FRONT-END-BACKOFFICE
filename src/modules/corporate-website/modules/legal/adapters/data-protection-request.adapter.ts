import { LegalSectionFormValues } from "../interfaces/LegalForm";

export const mapDataProtectionFormToRequest = (
  form: Pick<LegalSectionFormValues, "title" | "content">,
): { title: string; content: string } => ({
  title: form.title ?? "",
  content: form.content ?? "",
});
