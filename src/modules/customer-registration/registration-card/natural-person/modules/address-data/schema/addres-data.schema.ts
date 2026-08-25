import { CountryCode } from "@global/constants/enums";
import * as yup from "yup";

export const addresDataSchema = yup.object().shape({
  country: yup.string().required("El campo es requerido"),
  department: yup.string().when("country", {
    is: CountryCode.PERU,
    then: (schema) => schema.required("El campo es requerido"),
    otherwise: (schema) => schema.optional(),
  }),
  province: yup.string().when("country", {
    is: CountryCode.PERU,
    then: (schema) => schema.required("El campo es requerido"),
    otherwise: (schema) => schema.optional(),
  }),
  district: yup.string().when("country", {
    is: CountryCode.PERU,
    then: (schema) => schema.required("El campo es requerido"),
    otherwise: (schema) => schema.optional(),
  }),
  direction: yup
    .string()
    .matches(
      /^[a-zA-Z0-9áéíóúÁÉÍÓÚüÜñÑãõÃÕçÇßàèêîôûÀÈÊÎÔÛ\s,.\-/()':#°&]+$/,
      "La dirección contiene caracteres no permitidos"
    )
    .required("El campo es requerido"),
});

export type AddresDataSchema = yup.InferType<typeof addresDataSchema>;
