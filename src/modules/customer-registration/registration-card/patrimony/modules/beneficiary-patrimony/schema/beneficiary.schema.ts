import {
  NAME_MAX_LENGTH,
  NAME_MIN_LENGTH,
  NAMES_REGEX,
} from "@global/constants/validation";
import { requiredDocNumberSchema } from "@global/schema/doc-number.schema";
import * as yup from "yup";

export const shareholderBeneficiarySchema = yup.object().shape({
  isShareholder: yup.string().required("Este campo es requerido"),
});

export type ShareholderBeneficiarySchema = yup.InferType<
  typeof shareholderBeneficiarySchema
>;

export const beneficiaryPatrimonyDataSchema = yup.object().shape({
  documentType: yup.string().required("El tipo de documento es requerido"),
  beneficiaryType: yup
    .string()
    .required("El tipo de beneficiario es requerido"),
  documentNumber: requiredDocNumberSchema("documentType"),
  firstName: yup
    .string()
    .matches(NAMES_REGEX, "Ingrese un nombre válido")
    .min(NAME_MIN_LENGTH, `Mínimo ${NAME_MIN_LENGTH} caracteres`)
    .max(NAME_MAX_LENGTH, `Máximo ${NAME_MAX_LENGTH} caracteres`)
    .required("Nombre es requerido"),
  paternalSurname: yup
    .string()
    .matches(NAMES_REGEX, "Ingrese un apellido válido")
    .required("Apellido paterno es requerido"),
  maternalSurname: yup
    .string()
    .matches(NAMES_REGEX, "Ingrese un apellido válido")
    .required("Apellido materno es requerido"),
  index: yup.string().required("Este campo es requerido"),
});

export const beneficiariesPatrimonyArrayDataSchema = yup.object().shape({
  beneficiaries: yup
    .array()
    .of(beneficiaryPatrimonyDataSchema)
    .required("Los beneficiarios son requeridos")
    .min(1, "Los beneficiarios son requeridos"),
});

export type BeneficieariesPatrimonyArrayDataSchema = yup.InferType<
  typeof beneficiariesPatrimonyArrayDataSchema
>;
export type BeneficiaryPatrimonyDataSchema = yup.InferType<typeof beneficiaryPatrimonyDataSchema>;
