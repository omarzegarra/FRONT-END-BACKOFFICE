import { IRescueRegisterForm } from "../interfaces/redemptions.interface";

export const RESCUE_TYPE_OPTIONS = [
  { value: "1", label: "Total" },
  { value: "2", label: "Parcial nro. cuotas" },
  { value: "3", label: "Parcial importe bruto" },
];

export const ACCOUNT_TYPE_OPTIONS = [
  { value: "1", label: "Cta. Bancaria en ficha" },
  { value: "2", label: "Nueva Cta. Bancaria" },
];

export const CURRENCY_OPTIONS = [
  { value: "1", label: "Soles" },
  { value: "2", label: "Dólares" },
];

export const INITIAL_RESCUE_REGISTER_FORM: IRescueRegisterForm = {
  codigoRescate: 0,
  participe: "",
  codigoParticipe: "0",
  codigoFondo: "0",
  codigoPromotor: "0",
  tipoRescate: "0",
  ctaBancaria: "0",
  cantidad: "0",
  bancoCC: "",
  bancoCodigo: "0",
  tipoCuenta: "",
  moneda: "1",
  bancoCCI: "",
  fechaEjecucion: "",
};
