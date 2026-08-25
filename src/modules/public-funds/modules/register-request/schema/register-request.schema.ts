import * as yup from "yup";

export const registerRequestFormSchema = yup.object().shape({
  participant: yup.string().trim().required().nonNullable(),
  investmentFund: yup.string().required().nonNullable(),
  official: yup.string(),
  currency: yup.string(),
  investmentDate: yup.string().transform((value, originalValue) => {
    return originalValue === null ? "" : value
  }),
  investedQuotas: yup.number().nullable(),
  operationType: yup.string(),
  availableQuotas: yup.number().nullable(),
  quotasMin: yup.number().nullable(),
  quotas: yup
    .number()
    .integer("No se aceptan decimales")
    .nullable()
    .transform((value, originalValue) => {
      return originalValue === "" ? null : Number(originalValue);
    })
    .test(
      "is-greater-than-min",
      function (value) {
        const { quotasMin, investmentFund, investmentDate, hasExtraInvestment, investedQuotas, operationType, availableQuotas } = this.parent;
        if (!investmentFund || !investmentDate) {
          return true;
        }
        if (
          !((typeof quotasMin === "number" &&
            quotasMin !== null &&
            value !== null &&
            (value >= quotasMin)) ||
            (hasExtraInvestment && investedQuotas !== null && investedQuotas > 0))
        ) {
          return this.createError({
            message: `Debe ingresar como mínimo ${quotasMin} cuotas.`,
          });
        }
        if (operationType == "C" && value !== null && value > availableQuotas) {
          return this.createError({
            message: `No cuenta con cuotas disponibles para la inversión.`,
          });
        }

        return true;
      }
    ),
  hasExtraInvestment: yup.bool(),
  quotaValue: yup.string(),
  investmentAmount: yup.string(),
  comissions: yup.string(),
  depositAmount: yup.string(),
  paymentOrigin: yup.string().required().nonNullable(),
  placementType: yup.string(),
  paymentOriginDetails: yup
    .string()
    .nullable()
    .when("paymentOrigin", {
      is: v => v === "1",
      then: (s) => s.required("Seleccione una opción"),
    }),
});

export type RegisterRequestFormSchema = yup.InferType<typeof registerRequestFormSchema>;