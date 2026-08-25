import {
  NAME_MAX_LENGTH,
  NAME_MIN_LENGTH,
  NAMES_REGEX,
  NUMBER_ONLY_REGEX,
} from "@global/constants/validation";
import { requiredDocNumberSchema } from "@global/schema/doc-number.schema";
import * as yup from "yup";

export const searchPrecedentSchema = yup.object().shape({
  documentType: yup.string().required("Campo requerido"),
  documentNumber: requiredDocNumberSchema("documentType"),
  name: yup
    .string()
    .min(NAME_MIN_LENGTH, `Mínimo ${NAME_MIN_LENGTH} caracteres`)
    .required("Nombre es requerido"),
  nameOtherDocument: yup.string().when("documentType", {
    is: "0",
    then: (schema) =>
      schema
        .required("Campo requerido")
        .min(NAME_MIN_LENGTH, `Mínimo ${NAME_MIN_LENGTH} caracteres`),
  }),
  birthDate: yup.string().when("documentType", {
    is: "3",
    then: (schema) => schema.required("Campo requerido"),
  }),
});

export type SearchPrecedentSchema = yup.InferType<typeof searchPrecedentSchema>;
