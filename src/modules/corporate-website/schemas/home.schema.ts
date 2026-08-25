import * as yup from "yup";

export const homeSchema = yup.object({
  home: yup.object({
    heroSection: yup.object({
      title: yup.string().required("El título es obligatorio"),
      description: yup.string().required("La descripción es obligatoria"),
      isVisible: yup.boolean().required(),
      showVideo: yup.boolean().default(false),
      videoUrl: yup.string().nullable(),
      image: yup
        .mixed()
        .nullable()
        .required("La imagen del banner principal es obligatoria"),
    }),
    aboutUsSection: yup.object({
      prefix: yup.string().required("El prefijo es obligatorio"),
      title: yup.string().required("El título es obligatorio"),
      description: yup.string().required("La descripción es obligatoria"),
      isVisible: yup.boolean().required(),
      buttonText: yup.string().required("El texto del botón es obligatorio"),
      buttonUrl: yup
        .string()
        .url("Debe ser una URL válida")
        .required("La URL del botón es obligatoria"),
      image: yup
        .mixed()
        .nullable()
        .required("La imagen de la sección Nosotros es obligatoria"),
      stats: yup
        .array()
        .of(
          yup.object({
            indicator: yup.string().required("El indicador es obligatorio"),
            value: yup.string().required("El valor es obligatorio"),
          }),
        )
        .length(3),
    }),
    ourCompaniesSection: yup.object({
      title: yup.string().required("El título es obligatorio"),
      description: yup.string().required("La descripción es obligatoria"),
      isVisible: yup.boolean().required(),
      companies: yup
        .array()
        .of(
          yup.object({
            id: yup.string().required(),
            isVisible: yup.boolean().required(),
            abbreviation: yup
              .string()
              .required("La abreviatura es obligatoria"),
            name: yup
              .string()
              .required("El nombre de la empresa es obligatorio"),
            description: yup.string().required("La descripción es obligatoria"),
            color: yup.string().required("El color es obligatorio"),
            url: yup
              .string()
              .url("Debe ser una URL válida")
              .required("La URL es obligatoria"),
            image: yup
              .mixed()
              .nullable()
              .required("La imagen de la empresa es obligatoria"),
          }),
        )
        .required(),
    }),
    cookiesSection: yup.object({
      cookiePolicy: yup
        .string()
        .required("La política de cookies es obligatoria"),
      cookiePolicyUrl: yup
        .string()
        .url("Debe ser una URL válida")
        .required("El link de políticas de cookies es obligatorio"),
      cookiePopupConfig: yup
        .string()
        .required("La configuración del popup es obligatoria"),
      requiredCookies: yup
        .string()
        .required("La descripción de cookies necesarias es obligatoria"),
      optionalCookies: yup
        .string()
        .required("La descripción de cookies opcionales es obligatoria"),
    }),
    contactSection: yup.object({
      isVisible: yup.boolean().required(),
      mainImage: yup
        .mixed()
        .nullable()
        .required("La imagen principal de contacto es obligatoria"),
      buttonText: yup.string().required("El texto del botón es obligatorio"),
      confirmationImage: yup
        .mixed()
        .nullable()
        .required("La imagen de confirmación es obligatoria"),
      confirmationTitle: yup
        .string()
        .required("El título de confirmación es obligatorio"),
      confirmationDescription: yup
        .string()
        .required("La descripción de confirmación es obligatoria"),
    }),
    featuredNewsSection: yup.object({
      isVisible: yup.boolean().required(),
      title: yup.string().required("El título es obligatorio"),
      buttonText: yup.string().required("El texto del botón es obligatorio"),
      buttonUrl: yup
        .string()
        .url("Debe ser una URL válida")
        .required("La URL del botón es obligatoria"),
      news: yup
        .array()
        .of(
          yup.object({
            id: yup.string().required(),
            isVisible: yup.boolean().required(),
            abbreviation: yup
              .string()
              .required("La abreviatura es obligatoria"),
            name: yup
              .string()
              .required("El nombre de la empresa es obligatorio"),
            description: yup.string().required("La descripción es obligatoria"),
            color: yup.string().required("El color es obligatorio"),
            url: yup
              .string()
              .url("Debe ser una URL válida")
              .required("La URL es obligatoria"),
            image: yup
              .mixed()
              .nullable()
              .required("La imagen de la noticia destacada es obligatoria"),
          }),
        )
        .required(),
    }),
  }),
});

export type HomeSchemaType = yup.InferType<typeof homeSchema>;
