import { NAME_MIN_LENGTH, NAMES_REGEX } from "@global/constants/validation";
import { requiredDocNumberSchema } from "@global/schema/doc-number.schema";
import * as yup from "yup";

export const customerParticipantSchema = yup.object().shape({
  documentType: yup.string().required("El tipo de documento es requerido"),
  documentNumber: requiredDocNumberSchema("documentType"),
  customer: yup
    .string()
    .matches(NAMES_REGEX, "Ingrese un nombre válido")
    .min(NAME_MIN_LENGTH, `Mínimo ${NAME_MIN_LENGTH} caracteres`)
    .required("Campo requerido"),
  percentage: yup
    .string()
    .required("Campo requerido")
    .matches(/^\d+(\.\d{1,2})?$/, "Debe ser un número")
    .test("is-greater-than-zero", "Debe ser mayor a 0", (value) => {
      const numberValue = parseFloat(value || "0");
      return numberValue > 0;
    }),
  isCompleted: yup.boolean().default(false),
  index: yup.number(),
});

export const pooledCustomersSchema = yup.object().shape({
  quantity: yup
    .string()
    .required("Required")
    .matches(/^[0-9]+$/, "Must be a number")
    .test("is-greater-than-zero", "Must be greater than 0", (value) => {
      const numberValue = parseInt(value || "0", 10);
      return numberValue > 0;
    }),
  customerParticipants: yup
    .array()
    .of(customerParticipantSchema)
    .required("Campo requerido")
    .min(2, "Campo requerido")
    .test(
      "unique-document-number",
      "Los números de documento deben ser únicos",
      (value) => {
        const filledNumbers = value
          ?.map((item) => item.documentNumber)
          .filter(Boolean);
        const uniqueDocumentNumbers = new Set(filledNumbers);
        return filledNumbers?.length === uniqueDocumentNumbers.size;
      }
    )
    .test({
      name: "percentage-sum",
      message: "Deben sumar 100%",
      test(value) {
        if (!value) return true;

        const filledPercentages = value
          ?.map((item) => item.percentage)
          .filter(Boolean);

        if (filledPercentages.length !== value.length) {
          return true;
        }

        const totalPercentage =
          filledPercentages.reduce((accc, item) => {
            const percentage = parseFloat(item || "0");
            return accc + percentage;
          }, 0) || 0;
        return totalPercentage === 100;
      },
    }),
  customer: yup.string().required("Campo requerido"),
});

export type CustomerParticipant = yup.InferType<
  typeof customerParticipantSchema
>;
export type PooledCustomers = yup.InferType<typeof pooledCustomersSchema>;
