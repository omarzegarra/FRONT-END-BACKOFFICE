export interface CuentaSaldoDetalleResponse {
  codigoCuenta: number
  nombreBanco: string
  cuentaOrigen: string
  moneda: string
  saldoContable: number
  saldoProvisionado: number
  saldoDisponible: number
}