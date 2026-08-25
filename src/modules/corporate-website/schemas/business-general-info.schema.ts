import * as yup from "yup";

const baseGeneralInfoSchema = yup.object({
  companyName: yup
    .string()
    .trim()
    .required("El nombre de empresa es obligatorio"),
  abbreviation: yup.string().trim().required("La abreviatura es obligatoria"),
  primaryColor: yup
    .string()
    .trim()
    .required("El color primario es obligatorio"),
  sortOrder: yup.number().required("El ordenamiento es obligatorio"),
  colorLogoUrl: yup
    .mixed()
    .nullable()
    .required("El logo a color es obligatorio"),

  clientRegistrationButtonActive: yup.boolean().required(),
  clientRegistrationButtonLink: yup
    .string()
    .when("clientRegistrationButtonActive", {
      is: true,
      then: (schema) =>
        schema.trim().required("El link de botón Hazte cliente es obligatorio"),
      otherwise: (schema) => schema.trim(),
    }),

  myAccountButtonActive: yup.boolean().required(),
  myAccountButtonLink: yup.string().when("myAccountButtonActive", {
    is: true,
    then: (schema) =>
      schema.trim().required("El link de botón Mi cuenta es obligatorio"),
    otherwise: (schema) => schema.trim(),
  }),

  whatsappActive: yup.boolean().optional(),
  whatsappNumber: yup.string().when("whatsappActive", {
    is: true,
    then: (schema) =>
      schema.trim().required("El número de WhatsApp es obligatorio"),
    otherwise: (schema) => schema.trim().nullable(),
  }),
});

const corfidGeneralInfoSchema = baseGeneralInfoSchema.shape({
  whistleblowingChannelButtonActive: yup.boolean().optional(),
  whistleblowingChannelButtonLink: yup
    .string()
    .when("whistleblowingChannelButtonActive", {
      is: true,
      then: (schema) =>
        schema
          .trim()
          .required("El link de botón Canal de denuncias es obligatorio"),
      otherwise: (schema) => schema.trim(),
    }),
});

const safGeneralInfoSchema = baseGeneralInfoSchema.shape({
  clientRegistrationPersonaButtonActive: yup.boolean().optional(),
  clientRegistrationPersonaButtonLink: yup
    .string()
    .when("clientRegistrationPersonaButtonActive", {
      is: true,
      then: (schema) =>
        schema
          .trim()
          .required("El link de botón Hazte cliente - Persona es obligatorio"),
      otherwise: (schema) => schema.trim(),
    }),

  clientRegistrationCompanyButtonActive: yup.boolean().optional(),
  clientRegistrationCompanyButtonLink: yup
    .string()
    .when("clientRegistrationCompanyButtonActive", {
      is: true,
      then: (schema) =>
        schema
          .trim()
          .required("El link de botón Hazte cliente - Empresa es obligatorio"),
      otherwise: (schema) => schema.trim(),
    }),
});

type GeneralInfoCompanyKey = "SAB" | "SAF" | "ST" | "CORFID";

export function getBusinessGeneralInfoSchema(
  companyAbbreviation?: string,
): yup.ObjectSchema<yup.AnyObject> {
  const key = (
    companyAbbreviation || ""
  ).toUpperCase() as GeneralInfoCompanyKey;

  if (key === "SAF") return safGeneralInfoSchema;
  if (key === "CORFID" || key === "ST") return corfidGeneralInfoSchema;

  return baseGeneralInfoSchema;
}
