import { DocType, TYPE_LINKAGE_NP } from "@global/constants/enums";
import {
  DOC_TYPE_LENGTH,
  INTERNATIONAL_PHONE_MAX_LENGTH,
  NAME_MAX_LENGTH,
  NAME_MIN_LENGTH,
  NAMES_REGEX,
  NUMBER_ONLY_REGEX,
  PERU_PHONE_ISO_CODE,
  PERU_PHONE_LENGTH,
} from "@global/constants/validation";
import { requiredDocNumberSchema } from "@global/schema/doc-number.schema";
import * as yup from "yup";
import { basePEPSchema } from "./pep-data.schema";

export const linkageBaseInfoSchema = yup.object().shape({
  email: yup.string().email("Email no válido").required("Campo requerido"),
  phone: yup
    .string()
    .test("length-phone", "Número de celular inválido", (value) => {
      if (!value) return false;
      if (value.startsWith(PERU_PHONE_ISO_CODE))
        return value.length === PERU_PHONE_LENGTH;
      return value.length >= INTERNATIONAL_PHONE_MAX_LENGTH;
    })
    .required("Campo requerido"),
  hasPublicFunctions: yup.string().required("Este campo es requerido"),
  isInstitutionalInvestor: yup.string().required("Este campo es requerido"),
  publicEntityPosition: yup.string().when("hasPublicFunctions", {
    is: (hasPublicFunctions: string) => hasPublicFunctions === "1",
    then: (schema) => schema.required("Este campo es requerido"),
    otherwise: (schema) => schema.optional(),
  }),
  publicEntity: yup.string().when("hasPublicFunctions", {
    is: (hasPublicFunctions: string) => hasPublicFunctions === "1",
    then: (schema) => schema.required("Este campo es requerido"),
    otherwise: (schema) => schema.optional(),
  }),
  hasProxy: yup
    .string()
    .required("Debes seleccionar una opción")
    .oneOf(["1", "0"], "Debes seleccionar una opción válida"),
});

export const linkageDataSchema = linkageBaseInfoSchema.concat(basePEPSchema)

export type LinkageDataSchema = yup.InferType<typeof linkageDataSchema>;
