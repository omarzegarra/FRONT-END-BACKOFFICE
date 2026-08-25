import {
  NAME_MAX_LENGTH,
  NAME_MIN_LENGTH,
  NAMES_REGEX,
} from "@global/constants/validation";
import { requiredDocNumberSchema } from "@global/schema/doc-number.schema";
import * as yup from "yup";

export const typeBeneficiaryOptions = yup.object().shape({
  docType: yup.string().required("Tipo de documento es requerido"),
  docNumber: requiredDocNumberSchema("docType").test(
    "not-same-as-client",
    "El beneficiario no puede ser propio",
    function (docNumber) {
      const { docType } = this.parent;
      const { dataPerson } = this.options.context as any;
      if (!dataPerson) return true;

      return !(
        dataPerson.docType === docType &&
        dataPerson.docNumber === docNumber
      );
    }
  ),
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
});

export type TypeBeneficiaryOptions = yup.InferType<
  typeof typeBeneficiaryOptions
>;

export const beneficiaryDataSchema = yup.object().shape({
  beneficiary: yup.string().required("Campo requerido"),
  arrayBeneficiary: yup
    .array()
    .of(typeBeneficiaryOptions)
    .when("beneficiary", {
      is: "T",
      then: (schema) =>
        schema
          .of(typeBeneficiaryOptions)
          .min(1, "Campo requerido")
          .required("Campo requerido")
          .test(
            "unique-beneficiary",
            "Los beneficiarios deben ser únicos",
            (value) => {
              if (!value) return true;
              const seen = new Set();
              for (const item of value) {
                const key = `${item.docType}-${item.docNumber}`;
                if (seen.has(key)) return false;
                seen.add(key);
              }
              return true;
            }
          ),
      otherwise: (schema) => schema.notRequired(),
    }),
});

export type BeneficiaryDataSchema = yup.InferType<typeof beneficiaryDataSchema>;
