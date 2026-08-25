import { BaseResponse } from "@global/global.interface";
import * as yup from "yup";

export const registerLetterInstructionSchema = yup.object({
  company: yup.string().required("La empresa es requerida"),
  reference: yup.string().required("La referencia es requerida"),
  customer: yup.string().required("El cliente es requerido"),
  signedBy: yup.string().required("El firmado por es requerido"),
});

export type RegisterLetterInstructionSchema = yup.InferType<
  typeof registerLetterInstructionSchema
>;

export const getResponseInvestmentsSchema = yup.object({
  nemonico: yup.string(),
  codPais: yup.string(),
  codMoneda: yup.string(),
  codEmisor: yup.string(),
  codtab: yup.string(),
  nemonicoYEmpresa: yup.string(),
  tipoInversion: yup.string(),
});

export const getResponseInvestmentsArraySchema = yup.array().of(getResponseInvestmentsSchema);

export type GetResponseInvestmentsSchema = BaseResponse<
  yup.InferType<typeof getResponseInvestmentsArraySchema>
>;

export const getResponseApplicationsSchema = yup.object({
  codTab: yup.string(),
  aplicacion: yup.string(),
});

export const getResponseApplicationsArraySchema = yup.array().of(getResponseApplicationsSchema);


export type GetResponseApplicationsSchema = BaseResponse<
  yup.InferType<typeof getResponseApplicationsArraySchema>
>;

export const getResponseObligorsSchema = yup.object({
  codObligado: yup.string(),
  obligado: yup.string(),
});

export type GetResponseObligorsSchema = BaseResponse<
  yup.InferType<typeof getResponseObligorsSchema>>;

export const editLetterFormSchema = yup.object().shape({
  investment: yup.string().min(1, 'El campo "investment" es obligatorio'),
  aplication: yup.string().min(1, 'El campo "aplication" es obligatorio'),
  documentNumber: yup.string().min(1, 'El campo "documentNumber" es obligatorio'),
  amount: yup.string()
    .min(1, 'El campo "amount" es obligatorio')
    .test('is-number', 'El campo "amount" debe ser un número válido', (value) => {
      return !isNaN(parseFloat(value));
    }),
  required: yup.string().required('El campo "required" es obligatorio'),
  dateStart: yup.string().min(1, 'El campo "dateStart" es obligatorio'),
  dateEnd: yup.string().min(1, 'El campo "dateEnd" es obligatorio'),
  number: yup.string().optional(),
  type: yup.string().optional(),
  currencyType: yup.string().optional(),
});

export type EditLetterFormSchema = yup.InferType<typeof editLetterFormSchema>;