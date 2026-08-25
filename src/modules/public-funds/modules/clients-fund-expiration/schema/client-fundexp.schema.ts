import * as yup from "yup";
import { RENOVATION_SAF_TYPES } from "../const";

export const clientFundExpFormSchema = yup.object().shape({
  invFund: yup.string().required(),//podria ser obligatorio
  distAgent: yup.string(),
  functionary: yup.string(),
  client: yup.string(),
  status: yup.string(),
  expirationDate: yup.string().nullable()
});

export type ClientFundExpFormSchema = yup.InferType<typeof clientFundExpFormSchema>;

/* ************* Schema Principal Decision Cliente ************* */
export const decisionPanelFormSchema = yup.object().shape({
  decision: yup.string(),
  form: yup.string()
});

export type DecisionPanelFormSchema = yup.InferType<typeof decisionPanelFormSchema>;

/* ************* Schemas de Operación ************* */

/* ************* Renovacion SAF **************** */
export const operationRenovSafSchema = yup.object().shape({
  renovationType: yup.string(),
  invFund: yup.string().when('renovationType', {//para operaciones extrabursatiles
    is: (renovationType: string | null | undefined) => renovationType === RENOVATION_SAF_TYPES.EXTRABURSATIL.ID,
    then: (schema) => schema.required(),
  }),
  amount: yup.string().nullable(),
  operationOption: yup.string().when('renovationType', {//para operaciones bursatiles y retiro
    is: (renovationType: string | null | undefined) => renovationType === RENOVATION_SAF_TYPES.BURSATIL.ID,
    then: (schema) => schema.required(),
  }),
  operationAccount: yup.string(),
  increaseAmount: yup.string().nullable(),
  // Campos de cuenta destino (retiro)
  cci: yup.string().nullable()
  .matches(/^\d{20}$/, { message: "El CCI debe tener 20 dígitos numéricos.", excludeEmptyString: true })
  .when(['operationOption', 'renovationType'], {
    is: (operationOption: string | null | undefined, renovationType: string | null | undefined) => 
      !!operationOption && (!renovationType || renovationType === RENOVATION_SAF_TYPES.RETIRO.ID),
    then: (schema) => schema.required("El CCI es obligatorio."),
  }),
  holderName: yup.string().nullable().when(['operationOption', 'renovationType'], {
    is: (operationOption: string | null | undefined, renovationType: string | null | undefined) => 
      !!operationOption && (!renovationType || renovationType === RENOVATION_SAF_TYPES.RETIRO.ID),
    then: (schema) => schema.required(),
  }),
  bankName: yup.string().nullable().when(['operationOption', 'renovationType'], {
    is: (operationOption: string | null | undefined, renovationType: string | null | undefined) => 
      !!operationOption && (!renovationType || renovationType === RENOVATION_SAF_TYPES.RETIRO.ID),
    then: (schema) => schema.required(),
  }),
  accountNumber: yup.string().nullable().when(['operationOption', 'renovationType'], {
    is: (operationOption: string | null | undefined, renovationType: string | null | undefined) => 
      !!operationOption && (!renovationType || renovationType === RENOVATION_SAF_TYPES.RETIRO.ID),
    then: (schema) => schema.required(),
  }),
  currencyId: yup.string().nullable().when(['operationOption', 'renovationType'], {
    is: (operationOption: string | null | undefined, renovationType: string | null | undefined) => 
      !!operationOption && (!renovationType || renovationType === RENOVATION_SAF_TYPES.RETIRO.ID),
    then: (schema) => schema.required(),
  }),
  accountTypeId: yup.string().nullable().when(['operationOption', 'renovationType'], {
    is: (operationOption: string | null | undefined, renovationType: string | null | undefined) => 
      !!operationOption && (!renovationType || renovationType === RENOVATION_SAF_TYPES.RETIRO.ID),
    then: (schema) => schema.required(),
  }),
  documentType: yup.string().nullable().when(['operationOption', 'renovationType'], {
    is: (operationOption: string | null | undefined, renovationType: string | null | undefined) => 
      !!operationOption && (!renovationType || renovationType === RENOVATION_SAF_TYPES.RETIRO.ID),
    then: (schema) => schema.required(),
  }),
  documentNumber: yup.string().nullable().when(['operationOption', 'renovationType'], {
    is: (operationOption: string | null | undefined, renovationType: string | null | undefined) => 
      !!operationOption && (!renovationType || renovationType === RENOVATION_SAF_TYPES.RETIRO.ID),
    then: (schema) => schema.required(),
  }),
});

export type OperationRenovSafSchema = yup.InferType<typeof operationRenovSafSchema>;

export const renovationSafFormSchema = yup.object().shape({
  operations: yup.array().of(operationRenovSafSchema).min(1).max(3)
});

export type RenovationSafFormSchema = yup.InferType<typeof renovationSafFormSchema>;

/* ************** Depositos ********************* */

export const depositRenovationSchema = yup.object().shape({
  bankAccount: yup.string().required(),
  depositMethod: yup.string().required(),
  depositNumber: yup.string().required("En N° de Operacion es obligatorio."),
  amount: yup.string().required(),
  file: yup
      .mixed<File>()
      .required("El archivo es requerido"),
});

export type DepositRenovationSchema = yup.InferType<typeof depositRenovationSchema>;

/* ************** Retiro Total ********************* */

export const operationWithdrawalSchema = yup.object().shape({
  amount: yup.string().nullable(),
  operationOption: yup.string().required(),
  // Campos de cuenta destino (retiro)
  cci: yup.string().nullable()
  .matches(/^\d{20}$/, { message: "El CCI debe tener 20 dígitos numéricos.", excludeEmptyString: true })
  .required("El CCI es obligatorio."),
  holderName: yup.string().nullable().required(),
  bankName: yup.string().nullable().required(),
  accountNumber: yup.string().nullable().required(),
  currencyId: yup.string().nullable().required(),
  accountTypeId: yup.string().nullable().required(),
  documentType: yup.string().nullable().required(),
  documentNumber: yup.string().nullable().required(),
});

export type OperationWithdrawalSchema = yup.InferType<typeof operationWithdrawalSchema>;

export const withdrawalFormSchema = yup.object().shape({
  operations: yup.array().of(operationWithdrawalSchema).max(1)
});

export type WithdrwalFormSchema = yup.InferType<typeof withdrawalFormSchema>;

/* ************** Renovacion 3420 ********************* */

export const operationRenovation3420Schema = yup.object().shape({
  amount: yup.string().nullable(),
  operationOption: yup.string(),
  operationAccount: yup.string(),
  // Campos de cuenta destino (retiro)
  cci: yup.string().nullable()
    .matches(/^\d{20}$/, { message: "El CCI debe tener 20 dígitos numéricos.", excludeEmptyString: true })
    .when(['operationOption'], {
      is: (operationOption: string | null | undefined) =>
        !!operationOption,
      then: (schema) => schema.required("El CCI es obligatorio."),
    }),
  holderName: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  bankName: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  accountNumber: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  currencyId: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  accountTypeId: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  documentType: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  documentNumber: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
});

export type OperationRenovation3420Schema = yup.InferType<typeof operationRenovation3420Schema>;

export const renovation3420FormSchema = yup.object().shape({
  operations: yup.array().of(operationRenovation3420Schema).max(2)
});

export type Renovation3420FormSchema = yup.InferType<typeof renovation3420FormSchema>;

/* ************** Ampliación de Inversión ********************* */

export const operationExpansionInvSchema = yup.object().shape({
  invFund: yup.string().nullable(),
  amount: yup.string().nullable(),
  operationOption: yup.string(),
  // Campos de cuenta destino (retiro)
  cci: yup.string().nullable()
    .matches(/^\d{20}$/, { message: "El CCI debe tener 20 dígitos numéricos.", excludeEmptyString: true })
    .when(['operationOption'], {
      is: (operationOption: string | null | undefined) =>
        !!operationOption,
      then: (schema) => schema.required("El CCI es obligatorio."),
    }),
  holderName: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  bankName: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  accountNumber: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  currencyId: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  accountTypeId: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  documentType: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  documentNumber: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
});

export type OperationExpansionInvSchema = yup.InferType<typeof operationExpansionInvSchema>;

export const expansionInvFormSchema = yup.object().shape({
  operations: yup.array().of(operationExpansionInvSchema).min(1).max(2)
});

export type ExpansionInvFormSchema = yup.InferType<typeof expansionInvFormSchema>;

/* ************** Ampliación + Incremento ********************* */

export const operationIncreaseExpansionSchema = yup.object().shape({
  invFund: yup.string().nullable(),
  amount: yup.string().nullable(),
  increaseAmount: yup.string().nullable(),
  operationOption: yup.string(),
  // Campos de cuenta destino (retiro)
  cci: yup.string().nullable()
    .matches(/^\d{20}$/, { message: "El CCI debe tener 20 dígitos numéricos.", excludeEmptyString: true })
    .when(['operationOption'], {
      is: (operationOption: string | null | undefined) =>
        !!operationOption,
      then: (schema) => schema.required("El CCI es obligatorio."),
    }),
  holderName: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  bankName: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  accountNumber: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  currencyId: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  accountTypeId: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  documentType: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  documentNumber: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
});

export type OperationIncreaseExpansionSchema = yup.InferType<typeof operationIncreaseExpansionSchema>;

export const increaseExpansionFormSchema = yup.object().shape({
  operations: yup.array().of(operationIncreaseExpansionSchema).min(1).max(2)
});

export type IncreaseExpansionFormSchema = yup.InferType<typeof increaseExpansionFormSchema>;

/* ************** Capital Pendiente ********************* */

export const operationPendingCapitalSchema = yup.object().shape({
  invFund: yup.string().nullable(),
  amount: yup.string().nullable(),
  operationOption: yup.string(),
  // Campos de cuenta destino (retiro)
  cci: yup.string().nullable()
    .matches(/^\d{20}$/, { message: "El CCI debe tener 20 dígitos numéricos.", excludeEmptyString: true })
    .when(['operationOption'], {
      is: (operationOption: string | null | undefined) =>
        !!operationOption,
      then: (schema) => schema.required("El CCI es obligatorio."),
    }),
  holderName: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  bankName: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  accountNumber: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  currencyId: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  accountTypeId: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  documentType: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
  documentNumber: yup.string().nullable().when(['operationOption'], {
    is: (operationOption: string | null | undefined) =>
      !!operationOption,
    then: (schema) => schema.required(),
  }),
});

export type OperationPendingCapitalSchema = yup.InferType<typeof operationPendingCapitalSchema>;

export const pendingCapitalFormSchema = yup.object().shape({
  operations: yup.array().of(operationPendingCapitalSchema).min(1).max(2)
});

export type PendingCapitalFormSchema = yup.InferType<typeof pendingCapitalFormSchema>;

export type SupportedDecisionSchema = RenovationSafFormSchema | Renovation3420FormSchema | WithdrwalFormSchema | ExpansionInvFormSchema | IncreaseExpansionFormSchema | PendingCapitalFormSchema;
