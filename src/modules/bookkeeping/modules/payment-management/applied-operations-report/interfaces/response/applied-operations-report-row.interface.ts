export interface AppliedOperationsReportRow {
  idRegistro: number;
  numeroOperacion: string;
  fechaAplicada: string;
  fechaEmision: string;
  codigoBanco: number;
  banco: string;
  codigoMoneda: number;
  moneda: string;
  cuenta: string;
  importeOperacion: number;
  importeAplicadoSoles: number;
  importeAplicadoDolares: number;
  importeMonetizadoSoles: number;
  clientes: string;
  totalClientes: number;
  estado: 'PAGADO' | 'PAGO-PARCIAL';
}