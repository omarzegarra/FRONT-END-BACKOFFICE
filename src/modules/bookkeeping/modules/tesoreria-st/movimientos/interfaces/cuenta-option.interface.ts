export interface CuentaBancaria {
  nombreBanco: string;
  cuentaOrigen: string;
  moneda: "Soles" | "Dólares";
  saldoDisponible: number;
  codigoBanco: number;
  codigoCuenta: number;
  saldoProvisionado: number;
}

export interface CuentasResumenResponse {
  cuentasBancarias: CuentaBancaria[];
  totalSolesDisponibles: number;
  totalDolaresDisponibles: number;
}

export interface CuentaOption {
  value: string;
  label: string;
  numero: string;
  saldoFormateado: string;
  codigoBanco: number;
  codigoCuenta: number;
  moneda: "Soles" | "Dólares"
}