import { NAME_MAX_LENGTH, NAME_MIN_LENGTH, NAMES_REGEX } from '@global/constants/validation';
import { requiredDocNumberSchema } from '@global/schema/doc-number.schema';
import * as Yup from 'yup';

export const linkageFamilySchema = Yup.object().shape({
  documentType: Yup.string()
    .required('Tipo de documento es obligatorio'),

  documentNumber: requiredDocNumberSchema("documentType"),

  paternalSurname: Yup
        .string()
        .matches(NAMES_REGEX, "Ingrese un apellido válido"),

  maternalSurname: Yup
      .string()
      .optional()
      .test(
        "maternalSurname-validation",
        "Ingrese un apellido válido",
        (value) => !value || NAMES_REGEX.test(value),
      ),

  names: Yup
          .string()
          .matches(NAMES_REGEX, "Ingrese un nombre válido")
          .min(NAME_MIN_LENGTH, `Mínimo ${NAME_MIN_LENGTH} caracteres`)
          .max(NAME_MAX_LENGTH, `Máximo ${NAME_MAX_LENGTH} caracteres`),

  parent: Yup.string()
    .required('Parentesco es obligatorio'),
});

export type LinkAgeFamily = Yup.InferType<typeof linkageFamilySchema>;