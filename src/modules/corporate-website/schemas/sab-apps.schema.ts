import * as yup from "yup";
import type { BolsappConfig } from "../modules/businesses/interfaces/BusinessProfile";

export const sabAppConfigSchema = yup.object({
  cover: yup.object({
    visible: yup.boolean().required(),
    imageUrl: yup
      .mixed()
      .nullable()
      .required("La imagen principal de portada es obligatoria"),
    logoImageUrl: yup
      .mixed()
      .nullable()
      .required("El logo de portada es obligatorio"),
    description: yup
      .string()
      .trim()
      .required("La descripción de portada es obligatoria"),
  }),

  appStore: yup.object({
    active: yup.boolean().required(),
    imageUrl: yup
      .mixed()
      .nullable()
      .required("La imagen del botón App Store es obligatoria"),
    downloadLink: yup
      .string()
      .trim()
      .required("El link de descarga de App Store es obligatorio"),
  }),

  googlePlay: yup.object({
    active: yup.boolean().required(),
    imageUrl: yup
      .mixed()
      .nullable()
      .required("La imagen del botón Google Play es obligatoria"),
    downloadLink: yup
      .string()
      .trim()
      .required("El link de descarga de Google Play es obligatorio"),
  }),

  benefits: yup.object({
    visible: yup.boolean().required(),
    benefits: yup
      .array()
      .of(
        yup.object({
          show: yup.boolean().required(),
          iconUrl: yup
            .mixed()
            .nullable()
            .required("El icono del beneficio es obligatorio"),
          title: yup
            .string()
            .trim()
            .required("El título del beneficio es obligatorio"),
          description: yup
            .string()
            .trim()
            .required("La descripción del beneficio es obligatoria"),
        }),
      )
      .min(1, "Debe registrar al menos un beneficio"),
  }),

  howItWorks: yup.object({
    visible: yup.boolean().required(),
    title: yup
      .string()
      .trim()
      .required("El título de Como funciona es obligatorio"),
    description: yup
      .string()
      .trim()
      .required("La descripción de Como funciona es obligatoria"),
    steps: yup
      .array()
      .of(
        yup.object({
          stepNumber: yup
            .number()
            .typeError("El número de paso es obligatorio")
            .required("El número de paso es obligatorio"),
          title: yup
            .string()
            .trim()
            .required("El título del paso es obligatorio"),
          description: yup
            .string()
            .trim()
            .required("La descripción del paso es obligatoria"),
          imageUrl: yup
            .mixed()
            .nullable()
            .required("La imagen del paso es obligatoria"),
        }),
      )
      .min(1, "Debe registrar al menos un paso"),
  }),

  cta: yup.object({
    visible: yup.boolean().required(),
    title: yup
      .string()
      .trim()
      .required("El título de la sección CTA es obligatorio"),
    description: yup
      .string()
      .trim()
      .required("La descripción de la sección CTA es obligatoria"),
    buttonText: yup
      .string()
      .trim()
      .required("El texto del botón CTA es obligatorio"),
    registrationUrl: yup
      .string()
      .trim()
      .required("La URL de registro de la CTA es obligatoria"),
    loginUrl: yup
      .string()
      .trim()
      .required("La URL de inicio de sesión de la CTA es obligatoria"),
    imageUrl: yup
      .mixed()
      .nullable()
      .required("La imagen de la sección CTA es obligatoria"),
  }),
});