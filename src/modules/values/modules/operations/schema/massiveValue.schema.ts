import * as yup from "yup";

export const massiveValueSchema = yup.object().shape({
  conformity: yup.string().required("El campo 'conformidad' es obligatorio"),
  comment: yup.string().required("El campo 'comentario' es obligatorio"),
});

export type MassiveValueSchema = yup.InferType<typeof massiveValueSchema>;

export const massiveValueBody = yup.object().shape({
  codEmpresa: yup.number(),
  codCarta: yup.number(),
  codValores: yup.array().of(yup.number()),
  flagConf: yup.number(),
  txtConf: yup.string(),
  usuario: yup.string(),
});

export type MassiveValueBody = yup.InferType<typeof massiveValueBody>;
