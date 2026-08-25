import * as yup from "yup";

export const bodyCreateCommetSchema = yup.object().shape({
  codEmpresa: yup.string(),
  codCarta: yup.string(),
  codValor: yup.string(),
  comentario: yup.string(),
  usu: yup.string(),
});

export type BodyCreateCommentSchema = yup.InferType<typeof bodyCreateCommetSchema>;

export const createSchema = yup.object().shape({
  comment: yup.string().required("El comentario es requerido"),
});

export type CreateSchema = yup.InferType<typeof createSchema>;

