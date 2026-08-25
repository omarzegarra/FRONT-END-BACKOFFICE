import { CompanyType, CountryCode, DocType } from "@global/constants/enums";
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
import * as yup from "yup";

const OTHER_DOC_MIN_LENGTH = 2;
const OTHER_DOC_MAX_LENGTH = 25;

// Esquema del número de documento del titular jurídico. Para "OTRO T.DOC"
// se permite entre 2 y 25 caracteres; el resto de tipos mantiene sus reglas.
const ownerDocumentNumberSchema = yup
  .string()
  .when("documentType", ([documentType]: [DocType], schema) => {
    if (!documentType) return schema;

    switch (documentType) {
      case DocType.DNI:
        return schema
          .matches(NUMBER_ONLY_REGEX, "Ingrese solo números")
          .length(
            DOC_TYPE_LENGTH[DocType.DNI].length,
            `Ingrese ${DOC_TYPE_LENGTH[DocType.DNI].length} dígitos`
          );
      case DocType.CE:
        return schema
          .min(
            DOC_TYPE_LENGTH[DocType.CE].min,
            `Mínimo ${DOC_TYPE_LENGTH[DocType.CE].min} dígitos`
          )
          .max(
            DOC_TYPE_LENGTH[DocType.CE].max,
            `Máximo ${DOC_TYPE_LENGTH[DocType.CE].max} dígitos`
          );
      case DocType.RUC:
        return schema
          .matches(NUMBER_ONLY_REGEX, "Ingrese solo números")
          .length(
            DOC_TYPE_LENGTH[DocType.RUC].length,
            `Ingrese ${DOC_TYPE_LENGTH[DocType.RUC].length} dígitos`
          );
      case DocType.PASSPORT:
        return schema
          .min(
            DOC_TYPE_LENGTH[DocType.PASSPORT].min,
            `Mínimo ${DOC_TYPE_LENGTH[DocType.PASSPORT].min} dígitos`
          )
          .max(
            DOC_TYPE_LENGTH[DocType.PASSPORT].max,
            `Máximo ${DOC_TYPE_LENGTH[DocType.PASSPORT].max} dígitos`
          );
      default:
        return schema
          .min(
            OTHER_DOC_MIN_LENGTH,
            `Mínimo ${OTHER_DOC_MIN_LENGTH} caracteres`
          )
          .max(
            OTHER_DOC_MAX_LENGTH,
            `Máximo ${OTHER_DOC_MAX_LENGTH} caracteres`
          );
    }
  })
  .required("Número de documento es requerido");

export const generalDataJuridicalSchema = yup.object().shape({
  company: yup.string().optional(),
  typeProduct: yup.string().optional(),

  constitutionCountry: yup.string().required("Campo requerido"),
  accountType: yup.string().when("constitutionCountry", {
    is: "PE",
    then: (s) => s.required("Campo requerido"),
    otherwise: (s) => s.notRequired(),
  }),
  otherAccountType: yup.string().when("accountType", {
    is: "11",
    then: (s) => s.required("Campo requerido").max(50, "Máximo 50 caracteres"),
    otherwise: (s) => s.notRequired(),
  }),
  documentType: yup.string().required("Campo requerido"),
  documentNumber: ownerDocumentNumberSchema,

  // Declaración de Residencia Fiscal. Solo aplica a SAF cuando el país de
  // constitución es distinto de PE. En ese caso se solicita el TIN o, en su
  // defecto, el indicador del motivo por el cual no se cuenta con uno.
  tinNumber: yup
    .string()
    .test(
      "tin-residence-required",
      "Campo requerido",
      function (value) {
        const { company, constitutionCountry, tinIndicator } = this.parent;
        const needsTin =
          company === CompanyType.SAF &&
          !!constitutionCountry &&
          constitutionCountry !== CountryCode.PERU;
        // Se exige al menos uno: el número de TIN o el indicador de motivo.
        if (!needsTin) return true;
        return !!value || !!tinIndicator;
      },
    ),
  tinIndicator: yup.string().optional(),
  tinDescription: yup.string().when("tinIndicator", {
    is: (tinIndicator: string) => tinIndicator === "1",
    then: (s) => s.max(100, "Máximo 100 caracteres").required("Campo requerido"),
    otherwise: (s) => s.notRequired(),
  }),

  socialReason: yup.string().required("Campo requerido"),
  commercialName: yup.string().optional(),
  inscriptionCountry: yup.string().required("Campo requerido"),
  department: yup.string().when("inscriptionCountry", {
    is: "PE",
    then: (s) => s.required("Campo requerido"),
    otherwise: (s) => s.notRequired(),
  }),
  province: yup.string().when("inscriptionCountry", {
    is: "PE",
    then: (s) => s.required("Campo requerido"),
    otherwise: (s) => s.notRequired(),
  }),
  district: yup.string().when("inscriptionCountry", {
    is: "PE",
    then: (s) => s.required("Campo requerido"),
    otherwise: (s) => s.notRequired(),
  }),
  address: yup
    .string()
    .required("Campo requerido")
    .max(100, "Máximo 40 caracteres"),
  constitutionDate: yup.string().required("Campo requerido"),
  inscriptionNumber: yup.string().required("Campo requerido").max(20, "Máximo 20 caracteres"),
  corporateEmail: yup
    .string()
    .required("Este campo es obligatorio")
    .email("Correo inválido")
    .matches(
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
      "Debe incluir un dominio válido (ej: .com, .pe)",
    ),
  phoneNumber: yup
    .string()
    .test("length-phone", "Número de celular inválido", (value) => {
      if (!value) return false;
      if (value.startsWith(PERU_PHONE_ISO_CODE))
        return value.length === PERU_PHONE_LENGTH;
      return value.length >= INTERNATIONAL_PHONE_MAX_LENGTH;
    })
    .required("Campo requerido"),

  startActivityDate: yup
    .string()
    .required("Campo requerido")
    .test(
      "is-after-constitution",
      "Inicio de actividad no puede ser menor a la constitución",
      function (value) {
        const { constitutionDate } = this.parent;

        if (!value || !constitutionDate) return true;

        return new Date(value) >= new Date(constitutionDate);
      },
    ),
  economicActivity: yup.string().required("Campo requerido"),
  developmentCountry: yup.string().required("Campo requerido"),
  taxpayerState: yup.string().required("Campo requerido"),
  taxpayerCondition: yup.string().required("Campo requerido"),
  taxSituation: yup.string().when("company", {
    is: CompanyType.ST,
    then: (s) => s.notRequired(),
    otherwise: (s) => s.required("Este campo es obligatorio"),
  }),
  isRequiredUIF: yup.string().when("company", {
    is: CompanyType.ST,
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  complianceOfficer: yup.string().when("company", {
    is: CompanyType.ST,
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  isInstitutionalInvestor: yup.string().when("company", {
    is: CompanyType.ST,
    then: (s) => s.notRequired(),
    otherwise: (s) => s.required("Este campo es obligatorio"),
  }),

  // RiskProfile
  riskLevel: yup.string().when("company", {
    is: CompanyType.SAB,
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),

  //investorProfile
  knowledgeAboutStockMarket: yup.string().when(["company", "typeProduct"], {
    is: (company, productType) =>
      company === CompanyType.SAF &&
      (productType === "2" || productType === "3"),
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  investorExperienceLevel: yup.string().when(["company", "typeProduct"], {
    is: (company, productType) =>
      company === CompanyType.SAF &&
      (productType === "2" || productType === "3"),
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  liquidityImportance: yup.string().when(["company", "typeProduct"], {
    is: (company, productType) =>
      company === CompanyType.SAF &&
      (productType === "2" || productType === "3"),
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  investmentPercentageOfNetWorth: yup
    .string()
    .when(["company", "typeProduct"], {
      is: (company, productType) =>
        company === CompanyType.SAF &&
        (productType === "2" || productType === "3"),
      then: (s) => s.required("Este campo es obligatorio"),
      otherwise: (s) => s.notRequired(),
    }),
  riskTolerance: yup.string().when(["company", "typeProduct"], {
    is: (company, productType) =>
      company === CompanyType.SAF &&
      (productType === "2" || productType === "3"),
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),
  investmentHorizon: yup.string().when(["company", "typeProduct"], {
    is: (company, productType) =>
      company === CompanyType.SAF &&
      (productType === "2" || productType === "3"),
    then: (s) => s.required("Este campo es obligatorio"),
    otherwise: (s) => s.notRequired(),
  }),

  // ContactData (Opcional)
  names: yup
    .string()
    .optional()
    .test(
      "names-validation",
      `Ingrese un nombre válido (entre ${NAME_MIN_LENGTH} y ${NAME_MAX_LENGTH} caracteres)`,
      (value) => {
        if (!value) return true;
        return (
          NAMES_REGEX.test(value) &&
          value.length >= NAME_MIN_LENGTH &&
          value.length <= NAME_MAX_LENGTH
        );
      },
    ),
  paternalSurname: yup
    .string()
    .optional()
    .test(
      "paternalSurname-validation",
      "Ingrese un apellido válido",
      (value) => !value || NAMES_REGEX.test(value),
    ),
  maternalSurname: yup
    .string()
    .optional()
    .test(
      "maternalSurname-validation",
      "Ingrese un apellido válido",
      (value) => !value || NAMES_REGEX.test(value),
    ),
 email: yup
  .string()
  .optional()
  .test(
    "email-validation",
    "Correo inválido",
    (value) =>
      !value ||
      (/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value))
  ),
  phoneNumberPersonal: yup
  .string()
  .optional()
  .test("length-phone", "Número de celular inválido", (value) => {
    if (!value) return true;

    if (value.startsWith(PERU_PHONE_ISO_CODE)) {
      return value.length === PERU_PHONE_LENGTH;
    }

    return value.length >= INTERNATIONAL_PHONE_MAX_LENGTH;
  }),
});

export type GeneralDataJuridical = yup.InferType<
  typeof generalDataJuridicalSchema
>;
