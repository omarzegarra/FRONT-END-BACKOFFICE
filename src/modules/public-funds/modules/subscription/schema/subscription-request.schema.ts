import * as yup from "yup";

export const filterSubscriptionFundSchema = yup.object().shape({
  investmentFund: yup.string().nullable(),
  registerDate: yup.string().transform((value, originalValue) => {
    return originalValue === null ? "" : value
  }),
  investmentDate: yup.string().transform((value, originalValue) => {
    return originalValue === null ? "" : value
  }),
  participant: yup.string().nullable(),
  status: yup.string().nullable(),
  placementType: yup.string()
});

export type FilterSubscriptionSchema = yup.InferType<typeof filterSubscriptionFundSchema>;