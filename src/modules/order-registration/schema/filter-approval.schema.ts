import * as yup from "yup";

export const filterApprovalSchema = yup.object().shape({
  status: yup.string().required("El estado es requerido"),
});

export type FilterApprovalFormValues = yup.InferType<
  typeof filterApprovalSchema
>;
