import * as yup from "yup";

export const bodyRequestClientsSchema = yup.object().shape({
  codigoClienteCorp: yup.number(),
  codEmpresa: yup.number(),
  codigoCliente: yup.number(),
  usuario: yup.string(),
  codUsuario: yup.number(),
  nombreCliente: yup.string(),
  numeroDocumento: yup.string(),
  estado: yup.string(),
  nombreFuncionario: yup.string(),
  codigoCavali: yup.string(),
  fechaRegistro: yup.string().nullable().optional(),
});

export type BodyRequestClientsSchema = yup.InferType<
  typeof bodyRequestClientsSchema
>;

