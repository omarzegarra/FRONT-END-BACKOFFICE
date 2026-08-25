export interface EmpresaResultado {
  jobId: string;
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
  changeAllocationId: string | null;
  asientosGenerados: unknown[] | null;
}

export interface InputableChargesResult {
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
  resultadosPorEmpresa: EmpresaResultado[];
  erroresGlobales: string[];
}