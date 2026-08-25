import { CompanyType } from "@global/constants/enums";
import { ACCOUNT_TYPES_SAF } from "modules/customer-registration/consts/mocks";
import * as yup from "yup";

export const extraCardDataSchema = yup.object().shape({
  company: yup
    .array()
    .of(yup.string())
    .required("Campo obligatorio")
    .min(1, "Campo obligatorio"),
  typeProduct: yup.string().when("company", {
    is: (company: string[]) => company.includes(CompanyType.SAF),
    then: (schema) => schema.required("Campo requerido"),
    otherwise: (schema) => schema.notRequired().default(""),
  }),
  hasCorilLinkageSAF: yup
    .string()
    .oneOf(["0", "1"], "Campo requerido")
    .when("company", {
      is: (company: string[]) => company.includes(CompanyType.SAF),
      then: (schema) => schema.required("Campo requerido"),
      otherwise: (schema) => schema.notRequired().default("0"),
    }),
  typeCorilLinkageSAF: yup.string().when("hasCorilLinkageSAF", {
    is: (hasCorilLinkageSAF: string) => hasCorilLinkageSAF === "1",
    then: (schema) => schema.required("Campo requerido"),
    otherwise: (schema) =>
      schema
        .notRequired()
        .transform(() => "")
        .default(""),
  }),
  question1: yup.string().when("company", {
    is: (company: string[], typeProduct: string) => company.includes(CompanyType.SAF) && (typeProduct === ACCOUNT_TYPES_SAF[1].codigo || typeProduct === ACCOUNT_TYPES_SAF[2].codigo),
    then: (schema) => schema.required("Campo requerido"),
    otherwise: (schema) =>
    schema
      .notRequired()
      .default(""),
  }),
  question2: yup.string().when("company", {
    is: (company: string[], typeProduct: string) => company.includes(CompanyType.SAF) && (typeProduct === ACCOUNT_TYPES_SAF[1].codigo || typeProduct === ACCOUNT_TYPES_SAF[2].codigo),
    then: (schema) => schema.required("Campo requerido"),
    otherwise: (schema) =>
    schema
      .notRequired()
      .default(""),
  }),
  question3: yup.string().when("company", {
    is: (company: string[], typeProduct: string) => company.includes(CompanyType.SAF) && (typeProduct === ACCOUNT_TYPES_SAF[1].codigo || typeProduct === ACCOUNT_TYPES_SAF[2].codigo),
    then: (schema) => schema.required("Campo requerido"),
    otherwise: (schema) =>
    schema
      .notRequired()
      .default(""),
  }),
  question4: yup.string().when("company", {
    is: (company: string[], typeProduct: string) => company.includes(CompanyType.SAF) && (typeProduct === ACCOUNT_TYPES_SAF[1].codigo || typeProduct === ACCOUNT_TYPES_SAF[2].codigo),
    then: (schema) => schema.required("Campo requerido"),
    otherwise: (schema) =>
    schema
      .notRequired()
      .default(""),
  }),
  question5: yup.string().when("company", {
    is: (company: string[], typeProduct: string) => company.includes(CompanyType.SAF) && (typeProduct === ACCOUNT_TYPES_SAF[1].codigo || typeProduct === ACCOUNT_TYPES_SAF[2].codigo),
    then: (schema) => schema.required("Campo requerido"),
    otherwise: (schema) =>
    schema
      .notRequired()
      .default(""),
  }),
  typeProfile: yup.string().when("company", {
    is: (company: string[]) => company.includes(CompanyType.SAB),
    then: (schema) => schema.required("Campo requerido"),
    otherwise: (schema) => schema.notRequired(),
  }),
  typeOperation: yup
    .array()
    .of(yup.string())
    .when("company", {
      is: (company: string[]) => company.includes(CompanyType.SAB),
      then: (schema) =>
        schema.min(1, "Debe seleccionar al menos un tipo de operación"),
      otherwise: (schema) => schema.notRequired(),
    }),
  promoter: yup.string().when("company", {
    is: (company: string[]) => company.includes(CompanyType.SAF),
    then: (schema) => schema.required("Campo requerido"),
    otherwise: (schema) => schema.notRequired().default(""),
  }),
  officer: yup.string().when("company", {
    is: (company: string[]) => company.includes(CompanyType.SAB),
    then: (schema) => schema.required("Campo requerido"),
    otherwise: (schema) => schema.notRequired().default(""),
  }),
  hasCorilLinkageSAB: yup
    .string()
    .oneOf(["0", "1"], "Campo requerido")
    .when("company", {
      is: (company: string[]) => company.includes(CompanyType.SAB),
      then: (schema) => schema.required("Campo requerido"),
      otherwise: (schema) => schema.notRequired().default("0"),
    }),
  typeCorilLinkageSAB: yup.string().when("hasCorilLinkageSAB", {
    is: (hasCorilLinkageSAF: string) => hasCorilLinkageSAF === "1",
    then: (schema) => schema.required("Campo requerido"),
    otherwise: (schema) =>
      schema
        .notRequired()
        .transform(() => "")
        .default(""),
  }),
  officerST: yup.string().when("company", {
    is: (company: string[]) => company.includes(CompanyType.ST),
    then: (schema) => schema.notRequired().default(""),
    otherwise: (schema) => schema.notRequired().default(""),
  }),
  hasCorilLinkageST: yup
    .string()
    .oneOf(["0", "1"], "Campo requerido")
    .when("company", {
      is: (company: string[]) => company.includes(CompanyType.ST),
      then: (schema) => schema.required("Campo requerido"),
      otherwise: (schema) => schema.notRequired().default("0"),
    }),
  typeCorilLinkageST: yup.string().when("hasCorilLinkageST", {
    is: (hasCorilLinkageSAF: string) => hasCorilLinkageSAF === "1",
    then: (schema) => schema.required("Campo requerido"),
    otherwise: (schema) =>
      schema
        .notRequired()
        .transform(() => "")
        .default(""),
  }),
  typeSignature: yup.string().required("Debe seleccionar el tipo de firma"),
  exception: yup
    .string()
    .required("Campo obligatorio")
    .oneOf(["1", "0"], "Campo obligatorio"),
  typeException: yup.string().when("exception", {
    is: (exception: string) => exception === "1",
    then: (schema) => schema.required("Debe seleccionar el tipo de excepción"),
    otherwise: (schema) => schema.notRequired(),
  }),
  otherException: yup.string().when("typeException", {
    is: (typeException: string) => typeException === "2",
    then: (schema) => schema.required("Debe especificar el tipo de excepción"),
    otherwise: (schema) => schema.notRequired(),
  }),
  fileExceptionSAB: yup.mixed<File>().when(
    ["exception", "$company", "company"],
    {
      is: (exception: string, mainCompany: string, company: string[]) =>
        exception === "1" &&
        (mainCompany === CompanyType.SAB || company.includes(CompanyType.SAB)),
      then: (schema) => schema.required("Campo obligatorio"),
      otherwise: (schema) => schema.notRequired(),
    }
  ),
  fileExceptionSAF: yup.mixed<File>().when(
    ["exception", "$company", "company"],
    {
      is: (exception: string, mainCompany: string, company: string[]) =>
        exception === "1" &&
        (mainCompany === CompanyType.SAF || company.includes(CompanyType.SAF)),
      then: (schema) => schema.required("Campo obligatorio"),
      otherwise: (schema) => schema.notRequired(),
    }
  ),
  fileExceptionST: yup.mixed<File>().when(
    ["exception", "$company", "company"],
    {
      is: (exception: string, mainCompany: string, company: string[]) =>
        exception === "1" &&
        (mainCompany === CompanyType.ST || company.includes(CompanyType.ST)),
      then: (schema) => schema.required("Campo obligatorio"),
      otherwise: (schema) => schema.notRequired(),
    }
  ),
});

export type ExtraCardDataSchema = yup.InferType<typeof extraCardDataSchema>;
