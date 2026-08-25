import * as yup from "yup";

export const configurationFormsSchema = yup.object({
  contactFormVisible: yup.boolean().required(),
  contactCompany: yup
    .string()
    .trim()
    .required("Debe seleccionar la empresa para el formulario de contacto"),
  contactTitle: yup
    .string()
    .trim()
    .required("El título del formulario de contacto es obligatorio"),
  contactPhone: yup
    .string()
    .trim()
    .required("El teléfono de contacto es obligatorio"),
  contactWhatsapp: yup
    .string()
    .trim()
    .required("El número de WhatsApp es obligatorio"),
  contactAddress: yup
    .string()
    .trim()
    .required("La dirección de contacto es obligatoria"),
  contactButtonText: yup
    .string()
    .trim()
    .required("El texto del botón de contacto es obligatorio"),
  contactConfirmTitle: yup
    .string()
    .trim()
    .required("El título del mensaje de confirmación es obligatorio"),
  contactConfirmText: yup
    .string()
    .trim()
    .required("El texto del mensaje de confirmación es obligatorio"),
  contactEmails: yup
    .array()
    .of(
      yup
        .string()
        .trim()
        .email("Ingresa un correo válido")
        .required("El correo es obligatorio"),
    )
    .min(1, "Agrega al menos un correo de destino")
    .required(),

  workFormVisible: yup.boolean().required(),
  workTitle: yup
    .string()
    .trim()
    .required("El título del formulario de trabajo es obligatorio"),
  workDescription: yup
    .string()
    .trim()
    .required("La descripción del formulario de trabajo es obligatoria"),
  workButtonText: yup
    .string()
    .trim()
    .required("El texto del botón de trabajo es obligatorio"),
  workButtonUrl: yup
    .string()
    .trim()
    .url("La URL del botón de trabajo no es válida")
    .required("La URL del botón de trabajo es obligatoria"),
  workImage: yup
    .mixed()
    .nullable()
    .required("La imagen del formulario de trabajo es obligatoria"),
  workEmail1: yup
    .string()
    .trim()
    .email("El correo de destino de trabajo no es válido")
    .nullable()
    .optional(),
  workEmail2: yup
    .string()
    .trim()
    .email("El segundo correo de destino de trabajo no es válido")
    .nullable()
    .optional(),
});
