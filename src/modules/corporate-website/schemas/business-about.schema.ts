import * as yup from "yup";

const portadaNosotrosShape = {
  portadaVisible: yup.boolean().required(),
  prefix: yup.string().trim().required("El prefijo de portada es obligatorio"),
  title: yup.string().trim().required("El título de portada es obligatorio"),
  imageUrl: yup
    .mixed()
    .nullable()
    .required("La imagen de portada es obligatoria"),

  nosotrosVisible: yup.boolean().required(),
  nosotrosPrefix: yup
    .string()
    .trim()
    .required("El prefijo de la sección Nosotros es obligatorio"),
  nosotrosTitle: yup
    .string()
    .trim()
    .required("El título de la sección Nosotros es obligatorio"),
  nosotrosDescription: yup
    .string()
    .trim()
    .required("La descripción de la sección Nosotros es obligatoria"),
  nosotrosIndicators: yup
    .array()
    .of(
      yup.object({
        indicator: yup
          .string()
          .trim()
          .required("El nombre del indicador es obligatorio"),
        value: yup
          .string()
          .trim()
          .required("El valor del indicador es obligatorio"),
      }),
    )
    .min(1, "Debe registrar al menos un indicador"),
};

const plataformasDigitalesShape = {
  plataformasDigitalesVisible: yup.boolean().required(),
  plataformasDigitales: yup
    .array()
    .of(
      yup.object({
        title: yup
          .string()
          .trim()
          .required("El título de la plataforma digital es obligatorio"),
        imageUrl: yup
          .mixed()
          .nullable()
          .required("La imagen de la plataforma digital es obligatoria"),
        shortDescription: yup
          .string()
          .trim()
          .required(
            "La descripción breve de la plataforma digital es obligatoria",
          ),
      }),
    )
    .min(1, "Debe registrar al menos una plataforma digital"),
};

export const businessAboutStCorfidSchema = yup.object({
  ...portadaNosotrosShape,
  plataformasDigitalesVisible: yup.boolean().required(),
  plataformasDigitales: yup.array().default([]),
});

export const businessAboutSabSafSchema = yup.object({
  ...portadaNosotrosShape,
  ...plataformasDigitalesShape,
});

type BusinessAboutCompanyKey = "SAB" | "SAF" | "ST" | "CORFID";

export function getBusinessAboutSchema(
  companyAbbreviation?: string,
): yup.ObjectSchema<yup.AnyObject> {
  const key = (
    companyAbbreviation || ""
  ).toUpperCase() as BusinessAboutCompanyKey;
  if (key === "ST" || key === "CORFID") {
    return businessAboutStCorfidSchema as yup.ObjectSchema<yup.AnyObject>;
  }
  return businessAboutSabSafSchema as yup.ObjectSchema<yup.AnyObject>;
}
