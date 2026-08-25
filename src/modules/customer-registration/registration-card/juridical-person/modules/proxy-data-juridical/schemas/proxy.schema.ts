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

export const proxyDataFormSchema = Yup.object().shape({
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
  gender: Yup.string().required("Género es obligatorio"),
  maritalStatus: Yup.string().required("Estado civil es obligatorio"),
  birthDate: Yup.string()
    .required("Fecha de nacimiento es obligatoria")
    .nullable(),
  countryOfBirth: Yup.string().required("País de nacimiento es obligatorio"),
  nationality: Yup.string().required("Nacionalidad es obligatoria"),
  countryOfResidence: Yup.string().required(
    "País de residencia es obligatorio",
  ),
  department: Yup.string().when("countryOfResidence", {
    is: "PE",
    then: () => Yup.string().required("Campo requerido"),
    otherwise: (s) => s.optional(),
  }),
  province: Yup.string().when("countryOfResidence", {
    is: "PE",
    then: () => Yup.string().required("Campo requerido"),
    otherwise: (s) => s.optional(),
  }),
  district: Yup.string().when("countryOfResidence", {
    is: "PE",
    then: () => Yup.string().required("Campo requerido"),
    otherwise: (s) => s.optional(),
  }),
  address: Yup.string()
    .required("Dirección es obligatoria")
    .min(5, "La dirección debe tener al menos 5 caracteres"),
  nationalitySecond: Yup.string().optional(),
  documentTypeSecondNationality: Yup.string().when("nationalitySecond", {
    is: (s) => s.length > 0,
    then: () => Yup.string().required("Campo requerido"),
    otherwise: (s) => s.optional(),
  }),
  documentNumberSecondNationality: Yup.string().when("nationalitySecond", {
    is: (s) => s.length > 0,
    then: () => requiredDocNumberSchema("documentTypeSecondNationality"),
    otherwise: (s) => s.optional(),
  }),
  phone: Yup.string()
    .test("length-phone", "Número de celular inválido", (value) => {
      if (!value) return false;
      if (value.startsWith(PERU_PHONE_ISO_CODE))
        return value.length === PERU_PHONE_LENGTH;
      return value.length >= INTERNATIONAL_PHONE_MAX_LENGTH;
    })
    .required("Campo requerido"),
  email: Yup.string()
    .required("Correo electrónico es obligatorio")
    .email("Correo electrónico no es válido"),
  profession: Yup.string().when("company", {
    is: CompanyType.SAB,
    then: (s) => s.notRequired(),
    otherwise: (s) => s.required("Este campo es obligatorio"),
  }),
  occupation: Yup.string().when("company", {
    is: CompanyType.SAB,
    then: (s) => s.notRequired(),
    otherwise: (s) => s.required("Este campo es obligatorio"),
  }),
  charge: Yup.string().when("company", {
    is: CompanyType.SAB,
    then: (s) => s.notRequired(),
    otherwise: (s) => s.required("Este campo es obligatorio").max(50, "Máximo 50 caracteres"),
  }),
  isPep: Yup.boolean().when("company", {
    is: CompanyType.ST,
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  chargePep: Yup.string().when("isPep", {
    is: true,
    then: (s) =>
      s.required("Este campo es obligatorio").max(100, "Máximo 100 caracteres"),
    otherwise: (s) => s.notRequired(),
  }),
  institutionPep: Yup.string().when("isPep", {
    is: true,
    then: (s) =>
      s.required("Este campo es obligatorio").max(200, "Máximo 200 caracteres"),
    otherwise: (s) => s.notRequired(),
  }),
  hasFamilyLinkage: Yup.boolean().required("El campo es requerido"),
  hasJuridicalLinkage: Yup.boolean().required("El campo es requerido"),
  linkageFamily: Yup.array().when("hasFamilyLinkage", {
    is: true,
    then: () =>
      Yup.array()
        .min(1, "Debe haber al menos un vínculo familiar")
        .of(
          Yup.object().shape({
            documentType: Yup.string().required(
              "Tipo de documento es obligatorio",
            ),
            documentNumber: requiredDocNumberSchema("Número de documento"),
            paternalSurname: Yup.string().required(
              "Apellido paterno es obligatorio",
            ),
            maternalSurname: Yup.string().optional(),
            names: Yup.string().required("Nombres son obligatorios"),
            parent: Yup.string().required("Parentesco es obligatorio"),
          }),
        ),
    otherwise: (s) => s.notRequired(),
  }),

  linkageJuridical: Yup.array().when("hasJuridicalLinkage", {
    is: true,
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
  firmType: Yup.string().required("Tipo de firma es obligatorio"),
  inscriptionDatePower: Yup.string().required(
    "Fecha de inscripción del poder es obligatoria",
  ),
  registrationNumber: Yup.string().required(
    "Número de registro es obligatorio",
  ),
  inscriptionCountryPower: Yup.string().required(
    "País de inscripción del poder es obligatorio",
  ),
});

export type ProxyDataForm = Yup.InferType<typeof proxyDataFormSchema>;
