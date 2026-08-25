import { CompanyType, OriginFunds } from "@global/constants/enums";
import * as yup from "yup";

const fileUrlNameSchema = yup.object().shape({
  name: yup.string().required("El nombre del archivo es requerido"),
  url: yup
    .string()
    .required("La URL es requerida"),
});

export const statementSourceFundsSchema = yup.object().shape({
  originFunds: yup
    .array()
    .of(yup.string())
    .min(1, "Debe seleccionar al menos un origen de fondos")
    .required("El origen de fondos es requerido"),
  otherOption: yup.string().when("originFunds", {
    is: (originFunds: string[]) =>
      Array.isArray(originFunds) && originFunds.includes(OriginFunds.OTHERS),
    then: (schema) =>
      schema.required("Debe especificar el origen de fondos (otros)"),
    otherwise: (schema) => schema.notRequired(),
  }),
  policyTerms: yup
    .boolean()
    .oneOf([true], "Debe aceptar los términos y condiciones")
    .required("Debe aceptar los términos y condiciones"),
  typeProfile: yup.string().when("$company", {
    is: (company: string) => {
      return company === CompanyType.SAB;
    },
    then: (schema) => schema.required("Campo requerido"),
    otherwise: (schema) => schema.notRequired(),
  }),
  typeOperation: yup
    .array()
    .of(yup.string())
    .when("$company", {
      is: (company: string) => company === CompanyType.SAB,
      then: (schema) =>
        schema.min(1, "Debe seleccionar al menos un tipo de operación"),
      otherwise: (schema) => schema.notRequired(),
    }),
  successionFile: yup
    .array()
    .of(fileUrlNameSchema)
    .when("originFunds", {
      is: (originFunds: string[]) =>
        Array.isArray(originFunds) &&
        originFunds.includes(OriginFunds.SUCCESSION_ADVANCEMENT_OF_LEGITIMATE),
      then: (schema) =>
        schema
          .min(1, "Debe adjuntar el archivo de sucesión")
          .required("Debe adjuntar el archivo de sucesión"),
      otherwise: (schema) => schema.notRequired(),
    }),
  salePropertyFile: yup
    .array()
    .of(fileUrlNameSchema)
    .when("originFunds", {
      is: (originFunds: string[]) =>
        Array.isArray(originFunds) &&
        originFunds.includes(OriginFunds.SALE_OF_MOVABLE_IMMOVABLE_PROPERTY),
      then: (schema) =>
        schema
          .min(1, "Debe adjuntar el archivo de venta")
          .required("Debe adjuntar el archivo de venta"),
      otherwise: (schema) => schema.notRequired(),
    }),
  donationFile: yup
    .array()
    .of(fileUrlNameSchema)
    .when("originFunds", {
      is: (originFunds: string[]) =>
        Array.isArray(originFunds) &&
        originFunds.includes(OriginFunds.DONATION),
      then: (schema) =>
        schema
          .min(1, "Debe adjuntar el archivo de donación")
          .required("Debe adjuntar el archivo de donación"),
      otherwise: (schema) => schema.notRequired(),
    }),
  registerOtherCompany: yup.string().oneOf(["0", "1"]),
  typeSignature: yup.string().when("registerOtherCompany", {
    is: (registerOtherCompany: string) => registerOtherCompany === "0",
    then: (schema) => schema.required("Debe seleccionar el tipo de firma"),
    otherwise: (schema) => schema.notRequired(),
  }),
  hasRUT: yup
    .string()
    .required("Campo obligatorio")
    .oneOf(["1", "0"], "Campo obligatorio"),
  exception: yup
    .string()
    // .required("Campo obligatorio")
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
  fileException: yup.mixed<File>()
    .when("exception", {
      is: (exception: string) => exception === "1",
      then: (schema) =>
        schema.required("Debe adjuntar el archivo de excepción"),
      otherwise: (schema) => schema.notRequired(),
    }),
});

export type StatementSourceFundsSchema = yup.InferType<
  typeof statementSourceFundsSchema
>;
