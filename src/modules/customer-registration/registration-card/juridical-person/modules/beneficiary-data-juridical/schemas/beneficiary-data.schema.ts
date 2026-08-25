import { CompanyType } from "@global/constants/enums";
import {
  INTERNATIONAL_PHONE_MAX_LENGTH,
  NAME_MAX_LENGTH,
  NAME_MIN_LENGTH,
  NAMES_REGEX,
  PERU_PHONE_ISO_CODE,
  PERU_PHONE_LENGTH,
} from "@global/constants/validation";
import { requiredDocNumberSchema } from "@global/schema/doc-number.schema";
import * as Yup from "yup";

export const beneficiaryDataSchema = Yup.object().shape({
  secuentialCode: Yup.number().optional(),
  company: Yup.string().optional(),
  documentType: Yup.string().required("Tipo de documento es obligatorio"),
  documentNumber: requiredDocNumberSchema("documentType"),
  names: Yup.string()
    .matches(NAMES_REGEX, "Ingrese un nombre válido")
    .min(NAME_MIN_LENGTH, `Mínimo ${NAME_MIN_LENGTH} caracteres`)
    .max(NAME_MAX_LENGTH, `Máximo ${NAME_MAX_LENGTH} caracteres`),
  paternalSurname: Yup.string().matches(
    NAMES_REGEX,
    "Ingrese un apellido válido",
  ),
  maternalSurname: Yup.string()
    .optional()
    .test(
      "maternalSurname-validation",
      "Ingrese un apellido válido",
      (value) => !value || NAMES_REGEX.test(value),
    ),
  birthDate: Yup.string().required("Este campo es obligatorio"),
  nationality: Yup.string().when("company", {
    is: CompanyType.SAF,
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  countryOfResidence: Yup.string().when("company", {
    is: (company) => company !== CompanyType.SAB,
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  address: Yup.string().when("company", {
    is: CompanyType.SAF,
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  maritalStatus: Yup.string().when("company", {
    is: CompanyType.SAF,
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  documentTypeSpouse: Yup.string().when(["company", "maritalStatus"], {
    is: (company, maritalStatus) =>
      company === CompanyType.SAF && maritalStatus === "C",
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  documentNumberSpouse: Yup.string().when(["company", "maritalStatus"], {
    is: (company, maritalStatus) =>
      company === CompanyType.SAF && maritalStatus === "C",
    then: (s) => requiredDocNumberSchema("documentTypeSpouse"),
    otherwise: (s) => s.notRequired(),
  }),
  namesSpouse: Yup.string().when(["company", "maritalStatus"], {
    is: (company, maritalStatus) =>
      company === CompanyType.SAF && maritalStatus === "C",
    then: (s) =>
      s
        .required("Este campo es obligatorio")
        .matches(NAMES_REGEX, "Ingrese un nombre válido")
        .min(NAME_MIN_LENGTH, `Mínimo ${NAME_MIN_LENGTH} caracteres`)
        .max(NAME_MAX_LENGTH, `Máximo ${NAME_MAX_LENGTH} caracteres`),
    otherwise: (s) => s.notRequired(),
  }),
  paternalSurnameSpouse: Yup.string().when(["company", "maritalStatus"], {
    is: (company, maritalStatus) =>
      company === CompanyType.SAF && maritalStatus === "C",
    then: (s) =>
      s
        .required("Este campo es obligatorio")
        .matches(NAMES_REGEX, "Ingrese un apellido válido"),
    otherwise: (s) => s.notRequired(),
  }),
  maternalSurnameSpouse: Yup.string()
    .optional()
    .test(
      "maternalSurnameSpouse-validation",
      "Ingrese un apellido válido",
      (value) => !value || NAMES_REGEX.test(value),
    ),
  maritalRegime: Yup.string().when(["company", "maritalStatus"], {
    is: (company, maritalStatus) =>
      company === CompanyType.SAF && maritalStatus === "C",
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  birthDateSpouse: Yup.string().when(["company", "maritalStatus"], {
    is: (company, maritalStatus) =>
      company === CompanyType.SAF && maritalStatus === "C",
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  relationshipWithLegalPerson: Yup.string().when("company", {
    is: CompanyType.SAF,
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  phone: Yup.string().when("company", {
    is: CompanyType.SAF,
    then: (s) =>
      s
        .required("Este campo es obligatorio")
        .test("length-phone", "Número de celular inválido", (value) => {
          if (!value) return false;
          if (value.startsWith(PERU_PHONE_ISO_CODE))
            return value.length === PERU_PHONE_LENGTH;
          return value.length >= INTERNATIONAL_PHONE_MAX_LENGTH;
        }),
    otherwise: (s) => s.notRequired(),
  }),
  email: Yup.string().when("company", {
    is: CompanyType.SAF,
    then: (s) =>
      s.required("Este campo es obligatorio").email("Ingrese un email valido"),
    otherwise: (s) => s.notRequired(),
  }),
  beneficiaryType: Yup.string().when("company", {
    is: (company) => company !== CompanyType.ST,
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),

  isPep: Yup.boolean().when("company", {
    is: CompanyType.ST,
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  chargePep: Yup.string().when(["company", "isPep"], {
    is: (company, isPep) => company === CompanyType.ST && isPep === true,
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  institutionPep: Yup.string().when(["company", "isPep"], {
    is: (company, isPep) => company === CompanyType.ST && isPep === true,
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  hasFamilyLinkage: Yup.boolean().when("company", {
    is: CompanyType.ST,
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  hasJuridicalLinkage: Yup.boolean().when("company", {
    is: CompanyType.ST,
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  linkageFamily: Yup.array().when(["company", "hasFamilyLinkage"], {
    is: (company, hasFamilyLinkage) =>
      company === CompanyType.ST && hasFamilyLinkage === true,
    then: () =>
      Yup.array()
        .min(1, "Debe haber al menos un vínculo familiar")
        .of(
          // Se alinea con el schema del apoderado (linkage-family.schema.ts):
          // los datos se copian desde el paso de apoderado, donde el apellido
          // materno es opcional (extranjeros con C.E / pasaporte no lo tienen).
          Yup.object().shape({
            documentType: Yup.string().required(
              "Tipo de documento es obligatorio",
            ),
            documentNumber: requiredDocNumberSchema("documentType"),
            paternalSurname: Yup.string().matches(
              NAMES_REGEX,
              "Ingrese un apellido válido",
            ),
            maternalSurname: Yup.string()
              .optional()
              .test(
                "maternalSurname-linkage-validation",
                "Ingrese un apellido válido",
                (value) => !value || NAMES_REGEX.test(value),
              ),
            names: Yup.string()
              .matches(NAMES_REGEX, "Ingrese un nombre válido")
              .min(NAME_MIN_LENGTH, `Mínimo ${NAME_MIN_LENGTH} caracteres`)
              .max(NAME_MAX_LENGTH, `Máximo ${NAME_MAX_LENGTH} caracteres`),
            parent: Yup.string().required("Parentesco es obligatorio"),
          }),
        ),
    otherwise: (s) => s.notRequired(),
  }),

  linkageJuridical: Yup.array().when(["company", "hasJuridicalLinkage"], {
    is: (company, hasJuridicalLinkage) =>
      company === CompanyType.ST && hasJuridicalLinkage === true,
    then: () =>
      Yup.array()
        .min(1, "Debe haber al menos un vínculo jurídico")
        .of(
          Yup.object().shape({
            documentType: Yup.string().required(
              "Tipo de documento es obligatorio",
            ),
            documentNumber: Yup.string()
              .required("Número de documento es obligatorio"),
            socialReason: Yup.string().required("Razón social es obligatoria"),
            percentage: Yup.number()
              .required("Porcentaje es obligatorio")
              .positive("El porcentaje debe ser un número positivo")
              .max(100, "El porcentaje no puede ser mayor que 100")
              .min(0, "El porcentaje no puede ser menor que 0"),
          }),
        ),
    otherwise: (s) => s.notRequired(),
  }),
});

export type BeneficiaryDataForm = Yup.InferType<typeof beneficiaryDataSchema>;
