import * as yup from "yup";

export const aboutUsSchema = yup.object({
  aboutUs: yup.object({
    bannerSection: yup.object({
      isVisible: yup.boolean().required(),
      prefix: yup.string().required("El prefijo es obligatorio"),
      title: yup.string().required("El título es obligatorio"),
      description: yup.string().required("La descripción es obligatoria"),
      image: yup.mixed().nullable().required("La imagen del banner es obligatoria"),
    }),
    valuesSection: yup.object({
      isVisible: yup.boolean().required(),
      title: yup.string().required("El título es obligatorio"),
      description: yup.string().required("La descripción es obligatoria"),
      values: yup
        .array()
        .of(
          yup.object({
            isVisible: yup.boolean().required(),
            icon: yup.mixed().nullable().required("El icono del valor es obligatorio"),
            title: yup.string().required("El título del valor es obligatorio"),
            description: yup
              .string()
              .required("La descripción del valor es obligatoria"),
          }),
        )
        .default([]),
    }),
    socialResponsibilitySection: yup.object({
      isVisible: yup.boolean().required(),
      prefix: yup.string().required("El prefijo es obligatorio"),
      title: yup.string().required("El título es obligatorio"),
      paragraph: yup.string().required("El párrafo es obligatorio"),
      image: yup.mixed().nullable().required("La imagen de responsabilidad social es obligatoria"),
    }),
    ourTeamSection: yup.object({
      isVisible: yup.boolean().required(),
      title: yup.string().required("El título es obligatorio"),
      description: yup.string().required("La descripción es obligatoria"),
    }),
    directorySection: yup.object({
      isVisible: yup.boolean().required(),
      members: yup
        .array()
        .of(
          yup.object({
            isVisible: yup.boolean().required(),
            name: yup.string().required("El nombre es obligatorio"),
            position: yup.string().required("El cargo es obligatorio"),
            photo: yup.mixed().nullable().required("La foto del miembro del directorio es obligatoria"),
            pdfFile: yup.mixed().nullable(),
          }),
        )
        .default([]),
    }),
    mainExecutivesSection: yup.object({
      isVisible: yup.boolean().required(),
      members: yup
        .array()
        .of(
          yup.object({
            isVisible: yup.boolean().required(),
            name: yup.string().required("El nombre es obligatorio"),
            position: yup.string().required("El cargo es obligatorio"),
            photo: yup.mixed().nullable().required("La foto del ejecutivo es obligatoria"),
            pdfFile: yup.mixed().nullable(),
          }),
        )
        .default([]),
    }),
    supervisoryCompaniesSection: yup.object({
      isVisible: yup.boolean().required(),
      companies: yup
        .array()
        .of(
          yup.object({
            isVisible: yup.boolean().required(),
            url: yup.string().required("La URL es obligatoria"),
            icon: yup.mixed().nullable().required("El icono de la empresa supervisora es obligatorio"),
          }),
        )
        .default([]),
    }),
    associationsSection: yup.object({
      isVisible: yup.boolean().required(),
      associations: yup
        .array()
        .of(
          yup.object({
            isVisible: yup.boolean().required(),
            url: yup.string().optional(),
            icon: yup.mixed().nullable().required("El icono de la asociación es obligatorio"),
          }),
        )
        .default([]),
    }),
  }),
});

export type AboutUsSchemaType = yup.InferType<typeof aboutUsSchema>;
