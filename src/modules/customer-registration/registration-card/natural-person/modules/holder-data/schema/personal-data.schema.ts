import { CountryCode, DocType } from "@global/constants/enums";
import {
  DOC_TYPE_LENGTH,
  NAME_MAX_LENGTH,
  NAME_MIN_LENGTH,
  NAMES_REGEX,
  NUMBER_ONLY_REGEX,
} from "@global/constants/validation";
import { requiredDocNumberSchema } from "@global/schema/doc-number.schema";
import * as yup from "yup";

export const personalDataSchema = yup.object().shape({
  docType: yup.string().required("Tipo de documento es requerido"),
  docNumber: requiredDocNumberSchema("docType"),
  birthDate: yup.string().optional(),
  firstName: yup
    .string()
    .matches(NAMES_REGEX, "Ingrese un nombre válido")
    .min(NAME_MIN_LENGTH, `Mínimo ${NAME_MIN_LENGTH} caracteres`)
    .max(NAME_MAX_LENGTH, `Máximo ${NAME_MAX_LENGTH} caracteres`)
    .required("Nombre es requerido"),
  paternalSurname: yup.string().when("docType", {
    is: (docType: DocType) => docType === DocType.RUC,
    then: (schema) => schema.optional(),
    otherwise: (schema) =>
      schema
        .matches(NAMES_REGEX, "Ingrese un apellido válido")
        .required("Apellido paterno es requerido"),
  }),
  maternalSurname: yup.string().optional(),
  rucNumber: yup
    .string()
    .optional()
    .test(
      "rucNumberValidation",
      `Ingrese solo números y ${DOC_TYPE_LENGTH[DocType.RUC].length} dígitos`,
      (value) => {
        if (!value) return true; // Allow empty value
        return (
          NUMBER_ONLY_REGEX.test(value) &&
          value.length === DOC_TYPE_LENGTH[DocType.RUC].length
        );
      }
    ),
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
  // front: yup
  //   .string()
  //   .required("Campo requerido"),
  // back: yup
  //   .string()
  //   .required("Campo requerido")
});

export type PersonalDataSchema = yup.InferType<typeof personalDataSchema>;
