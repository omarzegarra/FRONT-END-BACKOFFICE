import * as yup from "yup";
import type { LegalTabId } from "../modules/legal/constants";

const isRichTextEmpty = (value: unknown): boolean => {
  if (value == null) return true;
  const text = String(value)
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .trim();
  return text.length === 0;
};

export const dataProtectionSchema = yup.object({
  title: yup.string().trim().required("El título es obligatorio"),
  content: yup
    .string()
    .test(
      "rich-text-required",
      "El contenido es obligatorio",
      (value) => !isRichTextEmpty(value),
    ),
});

export const termsAndConditionsSchema = yup.object({
  title: yup.string().trim().required("El título es obligatorio"),
  subtitle: yup.string().trim().required("El subtítulo es obligatorio"),
  content: yup
    .string()
    .test(
      "rich-text-required",
      "El contenido es obligatorio",
      (value) => !isRichTextEmpty(value),
    ),
});

export const complaintsBookSchema = yup.object({
  title: yup.string().trim().required("El título es obligatorio"),
  description: yup.string().trim().required("La descripción es obligatoria"),
  note: yup.string().trim().required("La nota es obligatoria"),
  buttonText: yup.string().trim().required("El texto del botón es obligatorio"),
  buttonUrl: yup.string().trim().required("La URL del botón es obligatoria"),
  confirmationTitle: yup
    .string()
    .trim()
    .required("El título del mensaje de confirmación es obligatorio"),
  confirmationText: yup
    .string()
    .trim()
    .required("El texto de confirmación es obligatorio"),
  destinationEmail: yup
    .string()
    .trim()
    .required("El correo de destino es obligatorio")
    .email("Debe ser un correo electrónico válido"),
});

const LEGAL_SCHEMAS: Record<LegalTabId, yup.ObjectSchema<yup.AnyObject>> = {
  "data-protection": dataProtectionSchema,
  "terms-and-conditions": termsAndConditionsSchema,
  "complaints-book": complaintsBookSchema,
};

export function getLegalSchemaForTab(tabId: LegalTabId) {
  return LEGAL_SCHEMAS[tabId];
}
