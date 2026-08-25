import * as yup from "yup";

export const modalManagementSchema = yup.object().shape({
  reason: yup.string().required("El motivo es obligatorio"),
});

export type ModalManagementSchemaType = yup.InferType<
  typeof modalManagementSchema
>;
