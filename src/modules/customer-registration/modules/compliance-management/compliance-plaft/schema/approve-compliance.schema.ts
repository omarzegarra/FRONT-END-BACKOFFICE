import * as yup from "yup";

export const approveCompliance = yup.object().shape({
  files: yup.array().of(yup.mixed<File>()).optional(),
});

export type ApproveCompliance = yup.InferType<typeof approveCompliance>;