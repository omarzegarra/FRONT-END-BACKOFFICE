import * as yup from "yup";

export const safFondosConfigSchema = yup.object({
  portada: yup.object({
    visible: yup.boolean().required(),
    title: yup
      .string()
      .trim()
      .required("El título de portada es obligatorio"),
    description: yup
      .string()
      .trim()
      .required("La descripción de portada es obligatoria"),
    imageUrl: yup
      .mixed()
      .nullable()
      .required("La imagen de portada es obligatoria"),
    secondaryTitle: yup
      .string()
      .trim()
      .required("El título secundario de portada es obligatorio"),
    secondaryDescription: yup
      .string()
      .trim()
      .required("La descripción secundaria de portada es obligatoria"),
  }),

  beneficios: yup.object({
    visible: yup.boolean().required(),
    prefix: yup
      .string()
      .trim()
      .required("El prefijo de la sección Beneficios es obligatorio"),
    title: yup
      .string()
      .trim()
      .required("El título de la sección Beneficios es obligatorio"),
    imageUrl: yup
      .mixed()
      .nullable()
      .required("La imagen de la sección Beneficios es obligatoria"),
    items: yup
      .array()
      .of(
        yup.object({
          contentTitle: yup
            .string()
            .trim()
            .required("El título de contenido del beneficio es obligatorio"),
          contentDescription: yup
            .string()
            .trim()
            .required("La descripción de contenido del beneficio es obligatoria"),
        }),
      )
      .min(1, "Debe registrar al menos un beneficio de contenido"),
  }),
});
