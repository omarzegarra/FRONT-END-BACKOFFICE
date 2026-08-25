import { requiredDocNumberSchema } from "@global/schema/doc-number.schema";
import * as Yup from "yup";

export const linkageJuridicalSchema = Yup.object().shape({
  documentType: Yup.string().required("Tipo de documento es obligatorio"),

  documentNumber: requiredDocNumberSchema("documentType"),

  socialReason: Yup.string().required("Razón social es obligatoria"),

  percentage: Yup.number()
    .transform((value, originalValue) => {
      if (originalValue === "") return 0;
      return Number(originalValue);
    })
    .max(100, "El porcentaje no puede ser mayor a 100%")
    .min(25, "El porcentaje no puede ser menor que 25%")
    .required("Porcentaje es obligatorio"),
});

export type LinkageJuridical = Yup.InferType<typeof linkageJuridicalSchema>;
