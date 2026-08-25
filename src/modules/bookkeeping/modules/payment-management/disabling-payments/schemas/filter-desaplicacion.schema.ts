import * as yup from "yup";

export const filterDesaplicacionSchema = yup.object({
  numeroFactura: yup.string().default(""),
  numeroOperacion: yup.string().default(""),
  nombreCliente: yup.string().default(""),
  libreria: yup.string().default(""),
  estadoPago: yup.string().default("TODAS"),
});

export type FilterDesaplicacionSchema = yup.InferType<
  typeof filterDesaplicacionSchema
>;