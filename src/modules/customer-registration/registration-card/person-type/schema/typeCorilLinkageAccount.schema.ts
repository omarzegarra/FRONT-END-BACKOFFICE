import { CompanyType } from "@global/constants/enums";
import * as yup from "yup";

export const typeCorilLinkageAccountSchema = yup.object({
  policyTerms: yup
    .boolean()
    .required("Campo requerido")
    .oneOf([true], "Debes aceptar los términos y condiciones"),
  hasVinculationCoril: yup
    .boolean()
    .required("Debes seleccionar una opción")
    .nullable(),
  vinculationCoril: yup.string().when("hasVinculationCoril", {
    is: true,
    then: (schema) => schema.required("Campo requerido"),
    otherwise: (schema) => schema.optional(),
  }),
  policyProtection: yup
    .boolean()
    .required("Campo requerido")
    .oneOf([true], "Debes aceptar la política de protección de datos"),
  addons: yup.boolean().optional(),
  officer: yup.string().when("$company", {
    is: (val: string) => {
      return val === CompanyType.SAB || val === CompanyType.SAF;
    },
    then: (schema) =>
      schema.trim().min(1, "Campo requerido").required("Campo requerido"),
    otherwise: (schema) => schema.optional(),
  }),
});

export type TypeCorilLinkageAccountSchema = yup.InferType<
  typeof typeCorilLinkageAccountSchema
>;

export const typeCorilLinkagePersonSchema = yup.object({
  policyTerms: yup.boolean().when("typePerson", {
    is: "2",
    then: (schema) =>
      schema
        .required("Campo requerido")
        .oneOf([true], "Debes aceptar los términos y condiciones"),
    otherwise: (schema) => schema.optional(),
  }),
  hasVinculationCoril: yup
    .boolean()
    .required("Debes seleccionar una opción")
    .nullable(),
  vinculationCoril: yup.string().when("hasVinculationCoril", {
    is: true,
    then: (schema) => schema.required("Campo requerido"),
    otherwise: (schema) => schema.optional(),
  }),
  policyProtection: yup.boolean().when("typePerson", {
    is: "2",
    then: (schema) =>
      schema
        .required("Campo requerido")
        .oneOf([true], "Debes aceptar la política de protección de datos"),
    otherwise: (schema) => schema.optional(),
  }),
  addons: yup.boolean().optional(),
  officer: yup.string().when(["typePerson", "$company"], {
    is: (typePerson: string, $company: string) => {
      ($company === CompanyType.SAB || $company === CompanyType.SAF) &&
        typePerson === "2";
    },
    then: (schema) =>
      schema.trim().min(1, "Campo requerido").required("Campo requerido"),
    otherwise: (schema) => schema.optional(),
  }),
});

export type TypeCorilLinkagePersonSchema = yup.InferType<
  typeof typeCorilLinkagePersonSchema
>;
