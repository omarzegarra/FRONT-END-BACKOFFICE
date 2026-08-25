import * as yup from "yup";

export const addDepositFormSchema = yup.object().shape({
  bankCode: yup.string().nonNullable(),
  depositType: yup.string().required().nonNullable(),
  amount: yup.string()
    .nonNullable()
    .matches(
      /^(?:\d{1,3}(?:,\d{3})*|\d+)(?:\.\d+)?$/,
      "Formato del monto no es válido"
    )
    .matches(
      /^\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?$|^\d+(?:\.\d{1,2})?$/,
      "Debe tener como máximo dos decimales"
    ),
  currency: yup.string(),
  cantOperation: yup.number().nonNullable(),
  operationNumber: yup
  .string()
  .required("Este campo es requerido")
  .when("cantOperation", {
    is: v => v > 0,
    then: schema => schema.max(0, "El número de operación ya existe"),
  }),
  file: yup
    .mixed<File>()
    .required("El archivo es requerido"),
  fileExt: yup.mixed().nullable()
});

export type AddDepositFormSchema = yup.InferType<typeof addDepositFormSchema>;