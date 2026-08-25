import * as yup from "yup";

export const configurationGeneralSchema = yup.object({
  corporateDataVisible: yup.boolean().required(),

  headerLogo: yup
    .mixed()
    .nullable()
    .when("corporateDataVisible", {
      is: true,
      then: (schema) =>
        schema.required("El logo de cabecera es obligatorio cuando la sección está visible"),
      otherwise: (schema) => schema,
    }),
  footerLogo: yup
    .mixed()
    .nullable()
    .when("corporateDataVisible", {
      is: true,
      then: (schema) =>
        schema.required("El logo de pie de página es obligatorio cuando la sección está visible"),
      otherwise: (schema) => schema,
    }),
  favicon: yup
    .mixed()
    .nullable()
    .when("corporateDataVisible", {
      is: true,
      then: (schema) =>
        schema.required("El favicon es obligatorio cuando la sección está visible"),
      otherwise: (schema) => schema,
    }),

  availableLanguages: yup
    .array()
    .of(yup.string().oneOf(["es", "en"]))
    .min(1, "Debe seleccionar al menos un idioma disponible"),

  primaryColor: yup
    .string()
    .trim()
    .required("El color primario es obligatorio"),
  secondaryColor: yup
    .string()
    .trim()
    .required("El color secundario es obligatorio"),

  showFacebook: yup.boolean().required(),
  facebookUrl: yup.string().when("showFacebook", {
    is: true,
    then: (schema) =>
      schema
        .trim()
        .url("El link de Facebook no es un URL válido")
        .required("El link de Facebook es obligatorio cuando está habilitado"),
    otherwise: (schema) => schema.trim(),
  }),

  showInstagram: yup.boolean().required(),
  instagramUrl: yup.string().when("showInstagram", {
    is: true,
    then: (schema) =>
      schema
        .trim()
        .url("El link de Instagram no es un URL válido")
        .required("El link de Instagram es obligatorio cuando está habilitado"),
    otherwise: (schema) => schema.trim(),
  }),

  showLinkedin: yup.boolean().required(),
  linkedinUrl: yup.string().when("showLinkedin", {
    is: true,
    then: (schema) =>
      schema
        .trim()
        .url("El link de LinkedIn no es un URL válido")
        .required("El link de LinkedIn es obligatorio cuando está habilitado"),
    otherwise: (schema) => schema.trim(),
  }),

  socialSeoVisible: yup.boolean().required(),
  allowIndexing: yup.boolean().required(),
  seoTitle: yup.string().when("socialSeoVisible", {
    is: true,
    then: (schema) =>
      schema
        .trim()
        .required("El título de SEO es obligatorio cuando la sección está visible"),
    otherwise: (schema) => schema.trim(),
  }),
  seoDescription: yup.string().when("socialSeoVisible", {
    is: true,
    then: (schema) =>
      schema
        .trim()
        .required("La descripción de SEO es obligatoria cuando la sección está visible"),
    otherwise: (schema) => schema.trim(),
  }),
});

