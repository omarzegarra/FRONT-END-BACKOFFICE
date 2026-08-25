import { DocType } from "@global/constants/enums";
import {
  DEFAULT_DOC_TYPE_MAX_LENGTH,
  DEFAULT_DOC_TYPE_MIN_LENGTH,
  DOC_RULES,
  DOC_TYPE_LENGTH,
  NUMBER_ONLY_REGEX,
} from "@global/constants/validation";
import * as yup from "yup";

export const requiredDocNumberSchema = (docTypeName: string) =>
  yup
    .string()
    .when(docTypeName, ([docType]: [DocType], schema) => {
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
    .required("Número de documento es requerido");

export const getDocumentNumberSchema = (docTypeName: string) =>
  yup
    .string()
    .when(docTypeName, ([docType]: [DocType], schema) => {
      if (!docType) return schema;

      const rule = DOC_RULES[docType];

      if (!rule) return schema;

      let s = schema;

      if (rule.regex) {
        s = s.matches(rule.regex, rule.formatMessage);
      }

      if (rule.exact !== undefined) {
        s = s.length(rule.exact, rule.lengthMessage);
      } else {
        if (rule.min !== undefined) s = s.min(rule.min, rule.lengthMessage);
        if (rule.max !== undefined) s = s.max(rule.max, rule.lengthMessage);
      }

      return s;
    })
    .required("Número de documento es requerido");