import * as yup from "yup";

export const modalOfficerSchema = yup.object().shape({
  officer: yup.string().required("El nombre del funcionario es requerido"),
});

export type ModalOfficerSchema = yup.InferType<typeof modalOfficerSchema>;
