import { NumberFormat } from "xlsx";

export interface IAsientosContablesResponse {
  items: IAsientoContableItem[];
  pagination: {
    page: number;
    size: number;
    totalPages: number;
    totalItems: number;
  };
}

export interface IAsientoContableItem {
  asientoContable: string;
  descripcion: string;
  refer: string;
  ticamb: number;
  tipo: string;
  monto: number;
  periodo: string;
  fechaAsiento: string;
}

export interface IIndiceLibroMayorMonedaResponse {
  cuenta: string;
  nombre: string;
  pagina: number;
}

export interface ISaldoCuentaDolares2DigitosResponse {
  cuenta: string;
  nombre: string;
  saldoApertura: number;
  saldoDebe: number;
  saldoHaber: number;
  saldoCierre: number;
}

export interface ISaldoCuentaDolares10DigitosResponse {
  cuenta: number;
  nombre: string;
  saldoApertura: number;
  saldoDebe: number;
  saldoHaber: number;
  saldoCierre: number;
}

export interface IBalanceComprobacionResponse {
  cuenta: string;
  nomEmp: string;
  saldoApertura: number;
  saldoDebe: number;
  saldoHaber: number;
  saldoCierre: number;
}

export interface IBalanceComprobacion2DigitosResponse {
  rubro: number;
  cuenta: number;
  nombre: string;
  saldoApertura: number;
  saldoDebe: number;
  saldoHaber: number;
  saldoSalida: number;
}

export interface IBalanceEEFFResponse {
  cuenta: string;
  nomEmp: string;
  saldoCierre: number;
  activo: number;
  pasivo: number;
  perdidaNaturaleza: number;
  gananciaNaturaleza: number;
  perdidaFuncion: number;
  gananciaFuncion: number;
}

export interface ILibroDiarioResponse {
  cuenta: string;
  compro: number;
  refer: number;
  cencos: number;
  dia: number;
  montoDebe: number;
  montoHaber: number;
  montoMe: number;
  texto: string;
  esSeparador: number;
  esSubtotal: number;
  esTotalDia: string;
  // sec: number;
  // tipoLinea: string;
  // totalDebe: number;
  // totalHaber: number;
}

// export interface ILibroMayorResponse {
 
//   anoMov: number;
//   cenCos: number;
//   compro: number;
//   cuentaFmt: string;
//   dbcr: string;
//   depto: number;
//   descri: string;
//   diaMov: number;
//   mesMov: number;
//   montoDebe: number;
//   montoHaber: number;
//   montoME: number;
//   montoSaldo: number;
//   nombreCuenta: string;
//   refer: string;
//   saldoAnterior: number;
//   saldoMEAnterior: number;
//   sec: number;
//   sinMovimiento: string;
//   montoExtranjero: number;
//   tipoLinea: string;
//   totalDebe: number;
//   totalHaber: number;
// }

export interface ILibroMayorResponse {
  empresa: string;
  ruc: string;
  titulo: string;
  numeroCuenta: string;
  nombreCuenta: string;
  fechaSaldoAnt: string;
  saldoAntMn: number;
  saldoAntMe: number;
  fecha: string;
  dpNumero: string;
  nroAsiento: number;
  descripcion: string;
  cliente: number;
  debe: number;
  haber: number;
  montoUsd: number;
  totalDebe: number;
  totalHaber: number;
  totalUsd: number;
  saldoFinalMn: number;
  saldoFinalMe: number;
  cuentaNum: number;
  numMov: number;
  tieneMov: number;
}
// export interface ILibroCajaBancosResponse {
//   fila: number;
//   tipoLinea: string;
//   sec: number;
//   cuentaFmt: string;
//   nomCta: string;
//   descUe: string;
//   diaMov: number;
//   compro: number;
//   refer: string;
//   descri: string;
//   cenCos: number;
//   dbcr: string;
//   abrv: string;
//   montoHaber: number;
//   montoME: number;
//   saldoCorriente: number;
//   saldoAnterior: number;
//   saldoMeAnterior: number;
//   totalDebe: number;
//   totalHaber: number;
//   saldoFinal: number;
//   saldoFinalMe: number;
//   tdCon: number;
//   tcCon: number;
//   sinMovimiento: string;
//   nbanco: number;
//   cbanco: number;
// }

export interface ILibroCajaBancosResponse {
  empresa: string;
  ruc: string;
  titulo: string;
  numeroCuenta: string;
  nombreCuenta: string;
  fechaSaldoAnt: string;
  saldoIniMn: number;
  saldoIniMe: number;
  dia: number;
  tipoCompra: string;
  compro: number;
  documento: number;
  cliente: number;
  descripcion: string;
  montoUsd: number;
  ingreso: number;
  egreso: number;
  saldo: number;
  totalIngresos: number;
  totalEgresos: number;
  fechaSaldoFin: string;
  saldoFinalMn: number;
  saldoFinalMe: number;
  cuentaNum: number;
  numMov: number;
  tieneMov: number;
}

export interface IReversedEntry {
  fullAccountCode: string;
  accountName: string;
  debitCredit: string;
  amount: number;
  correlative: number;
}

export interface IExchangeDifferenceReversalResponse {
  jobId: string;
  library: string;
  period: string;
  startTime: string;
  endTime: string;
  durationMs: number;
  entriesFound: number;
  entriesDeleted: number;
  reversedEntries: IReversedEntry[];
  totalDebitReversed: number;
  totalCreditReversed: number;
  status: string;
  errors: string[];
  warnings: string[];
}

export interface IChargeAllocationReversalResponse {
  jobId: string;
  library: string;
  companyCode: number;
  companyName: string | null;
  period: string;
  startTime: string;
  endTime: string;
  durationMs: number;
  entriesFound: number;
  entriesDeleted: number;
  // reversedEntries: IReversedEntry[];
  totalDebitReversed: number;
  totalCreditReversed: number;
  status: string;
  errors: string[];
  warnings: string[];
}