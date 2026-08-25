import { CompanyType } from "@global/constants/enums";
import { INTERNATIONAL_PHONE_MAX_LENGTH, PERU_PHONE_ISO_CODE, PERU_PHONE_LENGTH } from "@global/constants/validation";
import { requiredDocNumberSchema } from "@global/schema/doc-number.schema";
import * as Yup from "yup";

export const shareholderDataJuridicalSchema = Yup.object().shape({
  secuentialCode: Yup.number().optional(),
  company: Yup.string().optional(),
  documentType: Yup.string().required("Tipo de documento es requerido"),
  documentNumber: requiredDocNumberSchema("documentType"),
  businessName: Yup.string().required("Razón social es requerida"),
  countryOfResidence: Yup.string().required("País de residencia es requerido"),
  address: Yup.string().required("Dirección es requerida"),
  constitutionCountry: Yup.string().required("País de constitución es requerido"),
  percentageCapital: Yup.string()
    .required("Participación porcentual es requerida")
    .test(
      "percentage-range",
      "La participación debe ser mayor o igual a 25% y menor o igual a 100%",
      (value) => {
        if (!value) return false;
        const numberValue = Number(value);
        return numberValue >= 25 && numberValue <= 100;
      }
    ),
    phoneNumber: Yup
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

export type ShareholderDataJuridicalSchema = Yup.InferType<
  typeof shareholderDataJuridicalSchema
>;