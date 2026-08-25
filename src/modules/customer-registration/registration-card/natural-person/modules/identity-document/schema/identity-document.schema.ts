import * as yup from "yup";

export const identityDocumentSchema = yup.object().shape({
  front: yup.string().required("Campo requerido"),
  back: yup.string().required("Campo requerido"),
});

export type IdentityDocumentSchema = yup.InferType<
  typeof identityDocumentSchema
>;
