import * as yup from "yup";

export const bankDataSchemaJuridical = yup.object().shape({
  financialEntity: yup
    .string()
    .required('La entidad financiera es requerida'),
  money: yup
    .string()
    .required('La moneda es requerida'),
  typeAcount: yup
    .string()
    .required('El tipo de cuenta es requerido'),
  numberAccount: yup
    .string()
    .required('El número de cuenta es requerido'),
  cci: yup
    .string()
    .required('El CCI es requerido'),
  secuentialCode: yup.string().optional(),
  name: yup
    .string().required('El nombre es requerido'),
});

export type BankDataSchemaJuridical = yup.InferType<typeof bankDataSchemaJuridical>;