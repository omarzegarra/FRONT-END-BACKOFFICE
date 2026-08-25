import * as yup from "yup";

export const fundExpirationFilterSchema = yup.object().shape({
  anio: yup.string()
    .nullable(),
  mes: yup.string()
    .nullable()
});

export type FundExpFilterSchema = yup.InferType<typeof fundExpirationFilterSchema>;

export const fundExpMainFormSchema = yup.object().shape({
  rate: yup.string().required("La Tasa es obligatoria."),
  term: yup.string().required("El Plazo es obligatorio."),
  expirationQuote: yup.string().required("El V.C. Vencimiento es obligatorio."),
  expirationDate: yup
    .string()
    .required("La Fecha de Vencimiento es obligatoria."),
  paymentDate: yup
    .string()
    .required("La Fecha de Pago es obligatoria.")
    .test("is-after-expdate",
      "La Fecha Pago debe ser mayor a la Fecha Vencimiento",
      function (value) {
        const { expirationDate } = this.parent;
        if (!value || !expirationDate) return true;
        return new Date(value) >= new Date(expirationDate);
      })
});

export type FundExpMainFormSchema = yup.InferType<typeof fundExpMainFormSchema>;

export const fundExpirationFormSchema = yup.object().shape({
  proceso: yup.string().required("El Proceso es obligatorio."),
  fechaInicio: yup
    .string()
    .required("La Fecha de Inicio es obligatoria."),
  fechaFin: yup
    .string()
    .required("La Fecha de Fin es obligatoria.")
    .test("is-after-fechaini",
      "Fecha Fin no puede ser menor a la Fecha Inicio",
      function (value) {
        const { fechaInicio } = this.parent;
        if (!value || !fechaInicio) return true;
        return new Date(value) >= new Date(fechaInicio);
      })
});

export type FundExpFormSchema = yup.InferType<typeof fundExpirationFormSchema>;

export const accountFundExpFormSchema = yup.object().shape({
  alias: yup.string().required("El alias es obligatorio."),
  titular: yup.string().required("El titular es obligatorio."),
  ruc: yup.string().required("El RUC es obligatorio.")
    .matches(/^\d+$/, "El RUC solo debe contener números.")
    .length(11, "El ruc debe tener 11 caracteres."),
  banco: yup.string().required("El banco es obligatorio."),
  moneda: yup.string().required("La moneda es obligatoria."),
  nroCuenta: yup.string().required("El nro. de cuenta es obligatorio.")
    .matches(/^\d+$/, "El nro. de cuenta solo debe contener números.")
    .max(18, "El nro. de cuenta no debe superar los 18 caracteres."),
  nroCci: yup.string().required("El CCI es obligatorio.")
    .matches(/^\d+$/, "El CCI solo debe contener números.")
    .length(20, "El CCI debe tener 20 caracteres."),
  beneficiary: yup.string().required("El Beneficiario es obligatorio."),
  accountType: yup.string().required("El Tipo de Cuenta es obligatorio.")
});

export type AccountFundExpFormSchema = yup.InferType<typeof accountFundExpFormSchema>;

export const availableFundFormSchema = yup.object().shape({
  availableFund: yup.string().required("El fondo disponible es obligatorio."),
  invesmentDate: yup.string().required("La fecha de inversión es obligatorio."),
  valueQuote: yup.string(),
  account: yup.string().required("La cuenta bancaria es obligatoria."),
  distributors: yup.array<String>()
});

export type AvailableFundFormSchema = yup.InferType<typeof availableFundFormSchema>;

export const accountDecisionFormSchema = yup.object().shape({
  account: yup.string().required("El alias es obligatorio."),
  titular: yup.string(),
  ruc: yup.string(),
  banco: yup.string(),
  moneda: yup.string(),
  nroCuenta: yup.string(),
  nroCci: yup.string()
});

export type AccountDecisionFormSchema = yup.InferType<typeof accountDecisionFormSchema>;

export const optionFormSchema = yup.object().shape({
  option: yup.string().required("La opción es obligatoria."),
  account: yup.string(),
  titular: yup.string(),
  ruc: yup.string(),
  banco: yup.string(),
  moneda: yup.string(),
  nroCuenta: yup.string(),
  nroCci: yup.string(),
  agents: yup.array<String>()
});

export type OptionPaymentFormSchema = yup.InferType<typeof optionFormSchema>;

export const additionalConfigSchema = yup.object({
    investmentDate: yup.string().nullable().required("Campo requerido"),
    quoteValue: yup
        .number()
});

export type AdditionalConfigFormSchema = yup.InferType<typeof additionalConfigSchema>;