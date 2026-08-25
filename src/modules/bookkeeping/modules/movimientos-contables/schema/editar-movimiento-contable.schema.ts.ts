import * as yup from "yup";

  export const editarMovimientoContableSchema = yup.object({
      comprobante: yup.number().typeError("Comprobante invalido").required("Comprobante requerido"),
      contador: yup.number().typeError("Contador invalido").required("Contador requerido"),
      cuentaContable: yup.string().required("Cuenta contable requerida"),
      nombreCuenta: yup.string().nullable(),
      monto: yup.number().nullable(),
      debitoCredito: yup.string().oneOf(["D", "H"], "Debe seleccionar Debito o Credito").required("Debito/Credito requerido"),
      tipoCambio: yup.number().typeError("Tipo de cambio invalido").required("Tipo de cambio requerido"),
      montoME: yup.number().nullable(),
      descripcion: yup.string().required("Descripcion requerida"),
      referencia: yup.number().typeError("Referencia invalida").required("Referencia requerida"),
      fecha: yup.string().required("La fecha es requerida"),
      ano: yup.number().nullable(),
      mes: yup.number().nullable(),
      dia: yup.number().nullable(),
      usuario: yup.string().nullable(),
      moneda: yup.number().nullable()
  });

  export type EditarMovimientoContableSchema = yup.InferType<typeof editarMovimientoContableSchema>;