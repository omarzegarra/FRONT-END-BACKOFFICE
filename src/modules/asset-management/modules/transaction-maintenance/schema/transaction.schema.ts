import * as yup from "yup";

export const transactionArraySchema = yup.object().shape({
  value: yup.string().required("Campo requerido"),
  option: yup.string().required("Campo requerido"),
});

export const transactionFormSchema = yup.object().shape({
  highOrLow: yup.string().required("Campo requerido"),
  codeProperty: yup.string().required("Campo requerido"),
  currency: yup.string().required("Campo requerido"),
  propertyType: yup.string().required("Campo requerido"),
  accountingAccount: yup.string().required("Campo requerido"),
  obligation: yup
    .array()
    .of(transactionArraySchema)
    .required("Campo requerido")
    .min(1, "Debe ingresar al menos un Deber"),
  credit: yup
    .array()
    .of(transactionArraySchema)
    .required("Campo requerido")
    .min(1, "Debe ingresar al menos un Haber"),
});

export type TransactionFormSchema = yup.InferType<typeof transactionFormSchema>;

export type TransactionArrayValues = yup.InferType<typeof transactionArraySchema>;