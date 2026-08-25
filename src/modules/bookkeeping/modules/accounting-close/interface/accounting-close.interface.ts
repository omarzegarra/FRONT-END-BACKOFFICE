interface IPagination {
	page: number;
	size: number;
	totalPages: number;
	totalItems: number;
}

export interface IPatrimonyCloseResponse {
  items: IPatrimonyCloseItem[];
  pagination: {
    page: number;
    size: number;
    totalPages: number;
    totalItems: number;
  };
}

export type CalcFlag = 'A' | 'C' | 'N';

export interface IPatrimonyCloseItem {
  nomEmpresa: string;
  empresa: number;
  cuenta: string;
  cuentaBanco: string;
  descripcionBanco: string;
  descripcionCuenta: string;
  saldoBancario: string;
  fechaOperativo: string;
  diferencia: string;
  calculo: string;
  refer: number;
  debe: number;
  haber: number;
  saldoContable: number;
  fechaContable: string;
  saldoOperativo: number;
  fechaOperativa: string;
  saldoBanco: number;
  fechaBanco: string;
  diferenciaAsiento: number;
  cuadraAsiento: 'Cuadrado' | 'No cuadrado';
  diferenciaBanco: number;
  cuadraBanco: 'Cuadra' | 'No cuadra';
  periodo: string;
  job: string;
}

export interface ClosureStatusResponse {
  processId: string;
  status: "IN_PROCESS" | "SUCCESS" | "FAILED" | "PARTIAL_SUCCESS";
  totalRequested: number;
  migratedCount: number;
  errorCount: number;
  startedAt: string;
  finishedAt?: string;
  errorDetails?: string | null;
}

export interface BankReconciliationResponse {
  ctaContable: string;
  nomBanco: string;
  ctaBanco: string;
  codCoril: string;
  saldoBanco: number;
  saldoLibroBanco: number;
  saldoLibroBalance: number;
  difference: number;
  fechaBanco: string;
  fechaContable: string;
  calculo: string;
  periodo: string;
}

export type EstadoConciliacion = "INIT" | "OK" | "DISABLED" | "WARNING";

export interface CuentasActivasResponse {
  codEmp: number;
  nomEmp: string;
  ruc: number;
  libreria: string;
  dirEmp: string;
  empCor: string;
  fechReg: string;
  horaReg: string;
  userReg: string;
  codSubG: number;
  closingPeriod: string;
  difereciaConciliacion: number;
  conciliacionEstado: EstadoConciliacion | null;
  diferenciaAjusteTipoCambio: number;
  ajusteTipoCambioEstado: EstadoConciliacion | null;
  diferenciaCargasInputables: number;
  cargasInputbalesEstado: EstadoConciliacion | null;
  cierreContableEstado: EstadoConciliacion | null;
  diffAdjustId: number | null;
  changeAllocationId: number | null;
}

export interface PatrimonyCloseResponse {
  nomEmp: string;
  libreria: string;
  mesesCerrados: number;
  ene: CloseStatus;
  feb: CloseStatus;
  mar: CloseStatus;
  abr: CloseStatus;
  may: CloseStatus;
  jun: CloseStatus;
  jul: CloseStatus;
  ago: CloseStatus;
  set: CloseStatus;
  oct: CloseStatus;
  nov: CloseStatus;
  dic: CloseStatus;
}

export type CloseStatus = "CERRADO" | "ABIERTO";

export interface ExchangeAdjustmentRequest {
  companyCode?: number;           // modo individual
  companyCodes: number[];         // modo masivo o individual
  year: number;
  month: number;
  day: number;

  manualExchangeRate: boolean;
  purchaseExchangeRate?: number;
  saleExchangeRate?: number;

  currencyType: number;
  saveEntries: boolean;
  massiveProcess: boolean;  
}

export interface ExchangeAdjustmentJobResponse {
  jobId: string;
  state: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED";
  overallProgress: number;

  totalCompanies: number;
  completedCompanies: number;
  failedCompanies: number;
  pendingCompanies: number;

  exchangeRateInfo: {
    source: "MANUAL" | "TABLE";
    purchaseRate: number;
    saleRate: number;
    currencyType: number;
    currencyDescription: string;
  };

  companyStatuses: CompanyAdjustmentStatus[];

  summary: {
    totalAccounts: number;
    accountsWithAdjustment: number;
    accountsWithoutAdjustment: number;
    totalEntriesGenerated: number;
    totalDebit: number;
    totalCredit: number;
    difference: number;
    resultType: string;
    saved: boolean;
  }

  consolidatedSummary: {
    totalAccounts: number;
    totalEntries: number;
    totalDebit: number;
    totalCredit: number;
    companiesWithGain: number;
    companiesWithLoss: number;
    companiesNeutral: number;
  };

  errors: string[];
  startTime: string;
  endTime: string;
  elapsedTime: string;
  estimatedTimeRemaining: string;
}

export interface CompanyAdjustmentStatus {
  companyCode: number;
  library: string;
  companyName: string | null;
  state: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED";
  progress: number;

  totalAccounts: number;
  processedAccounts: number;
  entriesGenerated: number;

  totalDebit: number;
  totalCredit: number;
  difference: number;
  resultType: "GAIN" | "LOSS" | "NEUTRAL";

  errorMessage: string | null;
  executionTime: string;
  startTime: string;
  endTime: string;
}

export interface AsientoGenerado {
  cuentaContable: string;
  descripcionCuenta: string;
  saldoMN: number;
  saldoME: number;
  tipoCambio: number;
  saldoMNConAjuste: number;
  montoDiferencia: number;
  tipoMovimiento: string;
  grabado: boolean;
  zonaOriginal: number;
  rubroOriginal: number;
  cuentaOriginal: number;
  zonaeOriginal: number;
  sctaOriginal: number;
  auxlOriginal: number;
  subau1Original: number;
  cencosOriginal: number;
  subauxOriginal: number;
  matrizOriginal: number;
  agenceOriginal: number;
  areaOriginal: number;
  clausrOriginal: string;
}

export interface AsientoDetallado {
  zona: number;
  rubro: number;
  cuenta: number;
  scta: number;
  auxl: number;
  subaux: number;
  subau1: number;
  ano: number;
  mes: number;
  dia: number;
  compro: number;
  contad: number;
  refer: number;
  descri: string;
  monto: number;
  dbcr: string;
  ticamb: number;
  mtmext: number;
  matriz: number;
  area: number;
  zonae: number;
  agence: number;
  depto: number;
  cencos: number;
  label: string;
  clausr: string;
  anoIng: number;
  mesIng: number;
  diaIng: number;
  hora: number;
}



export interface ChargeGeneratedEntry {
  cuentaOriginal: string;
  cuentaDestino: string;
  tipoAsiento: string;
  dbcr: string;
  monto: number;
  descripcion: string;
  dia: number;
  contad: number;
  grabado: boolean;
}

export interface ChargeDetailedEntry {
  codEmpresa: string;
  nombreEmpresa: string;
  ano: number;
  mes: number;
  periodo: string;
  procesoExitoso: boolean;
  mensaje: string;
  totalMovimientosProcesados: number;
  totalAsientosGenerados: number;
  totalAsientosOmitidos: number;
  totalDebitos: number;
  totalCreditos: number;
  diferencia: number;
  fechaProceso: string;
  horaProceso: string;
  usuarioProceso: string;
  errores: string[];
  diffAdjustId: number;
  asientosGenerados: number;
}

export interface ChargeAllocationRequest {
  codEmpresas: string[];
  ano: number;
  mes: number;
  usuario: string;
  procesoMasivo: boolean;
  codEmp: string;
}

export interface MassiveExchangeAdjustmentRequest {
    fechaProceso: string;
    ano: number;
    mes: number;
    dia: number;
    grabarAsientos: boolean;
    empresas: number[];
}

export interface MassiveExchangeAdjustmentResponse {
    totalEmpresasProcesadas: number;
    totalEmpresasConError: number;
    tiempoTotalMs: number;
    resultados: any[]; 
    erroresGenerales: string[];
}

export interface ChargeAllocationResponse {
  totalEmpresas: number;
  empresasExitosas: number;
  empresasFallidas: number;

  procesoExitoso: boolean;
  mensajeGeneral: string;
  inicioProcesoGlobal: string;
  finProcesoGlobal: string;

  tiempoTotalMs: number;
  totalMovimientosProcesados: number;

  totalAsientosGenerados: number;
  totalDebitosConsolidado: number;

  totalCreditosConsolidado: number;
  resultadosPorEmpresa: ChargeDetailedEntry[];

  erroresGlobales: string[];
}

export interface MassiveChargeAllocationRequest {
    ano: number;
    mes: number;
    grabarAsientos: boolean;
    empresas: string[];
}

export interface MassiveChargeAllocationResponse {
    totalEmpresasProcesadas: number;
    totalEmpresasConError: number;
    tiempoTotalMs: number;
    resultados: any[];
    erroresGenerales: string[];
}
