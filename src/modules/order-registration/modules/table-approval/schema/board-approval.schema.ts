import * as yup from "yup";

export const boardApprovalSchema = yup.object().shape({
  status: yup.string().required("El estado es requerido"),
});

export type BoardApprovalFormValues = yup.InferType<typeof boardApprovalSchema>;