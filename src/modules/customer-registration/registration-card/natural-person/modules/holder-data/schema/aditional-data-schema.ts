import { CompanyType, CountryCode, DocType, TYPE_LINKAGE_NP } from "@global/constants/enums";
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

export const aditionalDataSchema = yup.object().shape({
  gender: yup.string().required("Campo requerido"),
  nationality: yup.string().required("Campo requerido"),
  secondNationality: yup.string().optional(),
  birthCountry: yup.string().required("Campo requerido"),
  birthDate: yup.string().required("Campo requerido"),
  maritalStatus: yup.string().required("Campo requerido"),
  docTypeSpouse: yup.string().when("maritalStatus", {
    is: "C",
    then: (schema) => schema.required("Campo requerido"),
  }),
  docNumberSpouse: yup.string().when("maritalStatus", {
    is: "C",
    then: (schema) => requiredDocNumberSchema("docTypeSpouse"),
  }),
  firstNameSpouse: yup.string().when("maritalStatus", {
    is: "C",
    then: (schema) =>
      schema
        .matches(NAMES_REGEX, "Ingrese un nombre válido")
        .min(NAME_MIN_LENGTH, `Mínimo ${NAME_MIN_LENGTH} caracteres`)
        .max(NAME_MAX_LENGTH, `Máximo ${NAME_MAX_LENGTH} caracteres`)
        .required("Nombre es requerido"),
  }),
  paternalSurnameSpouse: yup.string().when("maritalStatus", {
    is: "C",
    then: (schema) =>
      schema
        .matches(NAMES_REGEX, "Ingrese un apellido válido")
        .required("Apellido paterno es requerido"),
  }),
  maternalSurnameSpouse: yup.string().when("maritalStatus", {
    is: "C",
    then: (schema) =>
      schema.optional().test("apellido-materno-valido", "Ingrese un apellido válido", (val) =>
        !val || NAMES_REGEX.test(val)
      ),
  }),
  countryBornSpouse: yup.string().when("maritalStatus", {
    is: "C",
    then: (schema) => schema.required("Campo requerido"),
  }),
  nationalitySpouse: yup.string().when("maritalStatus", {
    is: "C",
    then: (schema) => schema.required("Campo requerido"),
  }),
  residenceCountrySpouse: yup.string().when("maritalStatus", {
    is: "C",
    then: (schema) => schema.required("Campo requerido"),
  }),
  birthDateSpouse: yup.string().when("maritalStatus", {
    is: "C",
    then: (schema) =>
      schema.required("Campo requerido"),
  }),
  genderSpouse: yup.string().when("maritalStatus", {
    is: "C",
    then: (schema) => schema.required("Campo requerido"),
  }),
  tinNumber: yup.string(),
  tinIndicator: yup.string(),
  tinDescription: yup.string().when("tinIndicator", {
    is: (tinIndicator: string) => tinIndicator === "1",
    then: (schema) =>
      schema.max(100, "Máximo 100 caracteres").required("Campo requerido"),
    otherwise: (schema) => schema.notRequired(),
  }),
  // isPEPSpouse: yup.string().when("maritalStatus", {
  //   is: "C",
  //   then: (schema) => schema.required("El campo es requerido"),
  // }),
  // typeLinkageSpouse: yup.string().when(["isPEPSpouse", "maritalStatus"], {
  //   is: (isPEPSpouse: string, maritalStatus: string) =>
  //     isPEPSpouse === "1" && maritalStatus === "C",
  //   then: (schema) => schema.required("Tipo de vinculación es requerido"),
  //   otherwise: (schema) => schema.optional(),
  // }),
  // documentTypePEP: yup.string().when("typeLinkageSpouse", {
  //   is: (periodicity: string) => periodicity === TYPE_LINKAGE_NP.FAMILY || periodicity === TYPE_LINKAGE_NP.BOTH,
  //   then: (schema) => schema.required("Tipo de documento es requerido"),
  //   otherwise: (schema) => schema.optional(),
  // }),
  // documentNumberPEP: yup.string().when("typeLinkageSpouse", {
  //   is: (periodicity: string) => periodicity === TYPE_LINKAGE_NP.FAMILY || periodicity === TYPE_LINKAGE_NP.BOTH,
  //   then: (schema) => requiredDocNumberSchema("documentTypePEP"),
  //   otherwise: (schema) => schema.optional(),
  // }),
  // firstNamePEP: yup.string().when("typeLinkageSpouse", {
  //   is: (periodicity: string) => periodicity === TYPE_LINKAGE_NP.FAMILY || periodicity === TYPE_LINKAGE_NP.BOTH,
  //   then: (schema) =>
  //     schema
  //       .matches(NAMES_REGEX, "Ingrese un nombre válido")
  //       .min(NAME_MIN_LENGTH, `Mínimo ${NAME_MIN_LENGTH} caracteres`)
  //       .max(NAME_MAX_LENGTH, `Máximo ${NAME_MAX_LENGTH} caracteres`)
  //       .required("Nombre es requerido"),
  //   otherwise: (schema) => schema.optional(),
  // }),
  // paternalLastNamePEP: yup.string().when("typeLinkageSpouse", {
  //   is: (periodicity: string) => periodicity === TYPE_LINKAGE_NP.FAMILY || periodicity === TYPE_LINKAGE_NP.BOTH,
  //   then: (schema) =>
  //     schema
  //       .matches(NAMES_REGEX, "Ingrese un apellido válido")
  //       .required("Apellido paterno es requerido"),
  //   otherwise: (schema) => schema.optional(),
  // }),
  // maternalLastNamePEP: yup.string().when("typeLinkageSpouse", {
  //   is: (periodicity: string) => periodicity === TYPE_LINKAGE_NP.FAMILY || periodicity === TYPE_LINKAGE_NP.BOTH,
  //   then: (schema) =>
  //     schema
  //       .matches(NAMES_REGEX, "Ingrese un apellido válido")
  //       .required("Apellido paterno es requerido"),
  //   otherwise: (schema) => schema.optional(),
  // }),
  // relationshipTypePEP: yup.string().when("typeLinkageSpouse", {
  //   is: (periodicity: string) => periodicity === TYPE_LINKAGE_NP.FAMILY || periodicity === TYPE_LINKAGE_NP.BOTH,
  //   then: (schema) => schema.required("Tipo de vinculación es requerido"),
  //   otherwise: (schema) => schema.optional(),
  // }),
  // rucPEP: yup.string().when("typeLinkageSpouse", {
  //   is: (periodicity: string) => periodicity === TYPE_LINKAGE_NP.JURIDICAL || periodicity === TYPE_LINKAGE_NP.BOTH,
  //   then: (schema) =>
  //     schema.test(
  //       "rucNumberValidation",
  //       `Ingrese solo números y ${DOC_TYPE_LENGTH[DocType.RUC].length} dígitos`,
  //       (value) => {
  //         if (!value) return true;
  //         return (
  //           NUMBER_ONLY_REGEX.test(value) &&
  //           value.length === DOC_TYPE_LENGTH[DocType.RUC].length
  //         );
  //       }
  //     ),
  //   otherwise: (schema) => schema.optional(),
  // }),
  // businessNamePEP: yup.string().when("typeLinkageSpouse", {
  //   is: (periodicity: string) => periodicity === TYPE_LINKAGE_NP.JURIDICAL || periodicity === TYPE_LINKAGE_NP.BOTH,
  //   then: (schema) => schema.required("Razón social es requerida"),
  //   otherwise: (schema) => schema.optional(),
  // }),
  // participationPercentagePEP: yup.string().when("typeLinkageSpouse", {
  //   is: (periodicity: string) => periodicity === TYPE_LINKAGE_NP.JURIDICAL || periodicity === TYPE_LINKAGE_NP.BOTH,
  //   then: (schema) =>
  //     schema
  //       .required("Porcentaje de participación es requerido")
  //       .matches(/^\d+(\.\d{1,2})?$/, "Debe ser un número")
  //       .test(
  //         "is-greater-than-twenty-five",
  //         "Debe ser mayor o igual a 25",
  //         (value) => {
  //           const numberValue = parseFloat(value || "0");
  //           return numberValue >= 25 && numberValue <= 100;
  //         }
  //       )
  //       .test(
  //         "is-greater-than-one-hundred",
  //         "Debe ser menor o igual a 100",
  //         (value) => {
  //           const numberValue = parseFloat(value || "0");
  //           return numberValue <= 100;
  //         }
  //       ),
  //   otherwise: (schema) => schema.optional(),
  // }),
});

export type AditionalDataSchema = yup.InferType<typeof aditionalDataSchema>;
