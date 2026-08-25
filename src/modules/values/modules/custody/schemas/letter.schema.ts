import * as yup from "yup";

export const letterListSchema = yup.object().shape({
  companyCode: yup.string().required("El codigo de la empresa es obligatorio"),
  cardCode: yup.string().required("El codigo de la carta es obligatorio"),
});

export type LettersListSchema = yup.InferType<typeof letterListSchema>;

export const letterSchema = yup.object({
  cardCode: yup.string().required("El código de la carta es requerido"),
  ValueCode: yup.string().required("El código de valor es requerido"),
  lastModified: yup.string().required("La última modificación es requerida"),
  mnemonic: yup.string().required("El mnemotécnico es requerido"),
  isin: yup.string().required("El ISIN es requerido"),
});

export type LetterSchema = yup.InferType<typeof letterSchema>;

export const updateIsinLetterSchema = yup.object().shape({
  mnemonic: yup.string().required("El nemotécnico es obligatorio"),
  newIsin: yup.string().required("El ISIN es obligatorio").length(12, "El ISIN debe tener 12 caracteres"),
});

export type UpdateIsinLetterSchema = yup.InferType<typeof updateIsinLetterSchema>;