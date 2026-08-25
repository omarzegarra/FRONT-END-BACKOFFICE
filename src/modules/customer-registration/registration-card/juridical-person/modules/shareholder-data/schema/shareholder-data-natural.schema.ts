import { CompanyType } from "@global/constants/enums";
import {
  NAME_MAX_LENGTH,
  NAME_MIN_LENGTH,
  NAMES_REGEX,
} from "@global/constants/validation";
import { requiredDocNumberSchema } from "@global/schema/doc-number.schema";
import * as Yup from "yup";

export const shareholderDataNaturalSchema = Yup.object().shape({
  company: Yup.string().optional(),
  secuentialCode: Yup.number().optional(),
  documentType: Yup.string().required("Tipo de documento es requerido"),
  documentNumber: requiredDocNumberSchema("documentType"),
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
  names: Yup.string()
    .matches(NAMES_REGEX, "Ingrese un nombre válido")
    .min(NAME_MIN_LENGTH, `Mínimo ${NAME_MIN_LENGTH} caracteres`)
    .max(NAME_MAX_LENGTH, `Máximo ${NAME_MAX_LENGTH} caracteres`),
  gender: Yup.string().required("Género es requerido"),
  maritalStatus: Yup.string().required("Estado civil es requerido"),
  birthDate: Yup.string().required("Fecha de nacimiento es requerida"),
  countryOfBirth: Yup.string().required("País de nacimiento es requerido"),
  nationality: Yup.string().required("Nacionalidad es requerida"),
  countryOfResidence: Yup.string().required("País de residencia es requerido"),
  address: Yup.string().required("Dirección es requerida"),
  percentageCapital: Yup.string()
    .required("Participación porcentual es requerida")
    .test(
      "percentage-range",
      "La participación debe ser mayor o igual a 25% y menor o igual a 100%",
      (value) => {
        if (!value) return false;
        const numberValue = Number(value);
        return numberValue >= 25 && numberValue <= 100;
      },
    ),
  profession: Yup.string().required("Profesión es requerida"),
  occupation: Yup.string().required("Ocupación es requerida"),
  charge: Yup.string()
    .required("Cargo es requerido")
    .max(50, "Máximo 50 caracteres"),
  centerWork: Yup.string().when("company", {
    is: CompanyType.SAF,
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  relationshipWithLegalPerson: Yup.string().required(
    "Este campo es obligatorio",
  ),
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
});

export type ShareholderDataNaturalSchema = Yup.InferType<
  typeof shareholderDataNaturalSchema
>;
