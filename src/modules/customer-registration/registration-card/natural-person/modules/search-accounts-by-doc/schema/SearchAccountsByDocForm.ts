import * as yup from "yup";
import { DEFAULT_DOC_TYPE_MAX_LENGTH, DEFAULT_DOC_TYPE_MIN_LENGTH, DOC_TYPE_LENGTH, NUMBER_ONLY_REGEX } from "@global/constants/validation";
import { DocType } from "@global/constants/enums";


export const searchAccountsByDocSchema = yup.object().shape({
  documentType: yup
    .string()
    .required("Tipo de documento es requerido"),

  documentNumber: yup
    .string()
    .when("documentType", ([docType]: [DocType], schema) => {
      if (!docType) return schema;

      switch (docType) {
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
              DEFAULT_DOC_TYPE_MIN_LENGTH,
              `Mínimo ${DEFAULT_DOC_TYPE_MIN_LENGTH} dígitos`
            )
            .max(
              DEFAULT_DOC_TYPE_MAX_LENGTH,
              `Máximo ${DEFAULT_DOC_TYPE_MAX_LENGTH} dígitos`
            );
      }
    })
    .required("Número de documento es requerido"),
});

export type SearchAccountsByDocForm = yup.InferType<
  typeof searchAccountsByDocSchema
>;
