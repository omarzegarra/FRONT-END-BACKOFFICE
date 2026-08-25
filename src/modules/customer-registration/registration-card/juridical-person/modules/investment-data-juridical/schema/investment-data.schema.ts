import * as yup from "yup";
import { CompanyType } from "@global/constants/enums";

export const buildInvestmentSchema = (fields: any[], company: string, requiresBankAccount = true) => {
  const shape: Record<string, any> = {};

  fields.forEach((field) => {
    shape[field.name] = yup.boolean().default(false);
  });

  shape["otherOriginFunds"] = yup.string().when("otros", {
    is: true,
    then: (schema) =>
      schema
        .required("Debe especificar el otro origen de fondos")
        .min(3, "Mínimo 3 caracteres"),
    otherwise: (schema) => schema.notRequired(),
  });

  shape["declarationOriginFunds"] = yup
    .boolean()
    .oneOf([true], "Debe aceptar la declaración");

  shape["confirmationRut"] =
    company === CompanyType.SAF
      ? yup.string().required("Debe seleccionar una opción")
      : yup.string().notRequired();

  shape["operations"] =
    company === CompanyType.SAB
      ? yup
          .array()
          .of(yup.string())
          .min(1, "Debe seleccionar al menos una operación")
          .required("Debe seleccionar al menos una operación")
      : yup.array().of(yup.string()).notRequired();

  shape["bankDataArr"] = requiresBankAccount
    ? yup.array().min(1, "Debe ingresar al menos una cuenta bancaria")
    : yup.array().notRequired();

  return yup
    .object()
    .shape(shape)
    .test("at-least-one-origin", function (values) {
      if (!values) return true;

      const isValid = fields.some((field) => values[field.name]);

      if (isValid) return true;

      return this.createError({
        path: "originFunds",
        message: "Debe seleccionar al menos un origen de fondos",
      });
    });
};

export type InvestmentDataSchema = yup.InferType<
  ReturnType<typeof buildInvestmentSchema>
>;
