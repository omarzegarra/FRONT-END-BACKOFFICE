// ─────────────────────────────────────────────────────────────
// Interfaces del módulo Gestión de Pagos Mensuales (SAF)
// Request/Response de las 4 APIs de saf-pagos-mensuales-back
// ─────────────────────────────────────────────────────────────

// ===== Api 1: Vistas / combos del panel =====
export interface IFondoActivo {
  codNomFondo: string;
  codFondo: number;
}

export interface IBancoCargo {
  codBanco: string;
}

export interface ITrxActivo {
  codigo: number;
  descripcion: string;
}

export interface IVistasPanelResponse {
  ListFondosActivo: IFondoActivo[];
  ListBancoCargo: IBancoCargo[];
  ListTrxActivos: ITrxActivo[];
}

// ===== Api 2: Consulta panel de gastos =====
// Filtros opcionales y combinables. Si se omiten pagina/tamPagina => total.
export interface ISaldoPanelGastoParams {
  pagina?: number;
  tamPagina?: number;
  fechaRegistro?: string; // ISO yyyy-MM-dd
  codFondo?: number;
  bancoCargo?: string;
  codTrx?: number;
  observaciones?: string; // 'CON' | 'SIN'
}

// Cada celda TRX puede venir como "R|1697.55" (R = en rojo) o "1697.55" o null.
export interface ISaldoPanelGastoItem {
  codFondo: number;
  nombreFondo: string;
  fechaCierre: string; // dd/MM/yyyy
  codMoneda: string;
  bancoCargo: string;
  comAdm: string | null;
  comAdmDeuda: string | null;
  valoriz: string | null;
  contrib: string | null;
  custodia: string | null;
  tasaSmv: string | null;
  auditoria: string | null;
  vigilancia: string | null;
  repOblig: string | null;
  garantia: string | null;
  fidGarantia: string | null;
  saldoBanco: string | null;
  saldoFinal: string | null;
  observaciones: string; // "CON OBSERVACIONES" | "SIN OBSERVACIONES"
  pks: number[];
}

export interface IPagination {
  page: number;
  size: number;
  totalRecords: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface ISaldoPanelGastoResponse {
  pageList: ISaldoPanelGastoItem[];
  pagination: IPagination;
}

// ===== Api 3: TRX con saldo (reporte histórico) =====
export interface ITrxConSaldoParams {
  pagina?: number;
  tamPagina?: number;
  fondo?: string | number;
  moneda?: string;
  estado?: string; // PROCESADO | NO PROCESADO
  periodo?: string; // DD/AAAA (fecha de procesamiento)
}

export interface ITrxConSaldoItem {
  fondo: number;
  trx: number;
  nombreFondo: string;
  banco: string;
  moneda: string;
  estado: string; // PROCESADO | NO PROCESADO
  motivo: string;
  monto: number;
  saldoBanco: number;
  provisionActual: number;
  fechaProceso: string[];
}

export interface ITrxConSaldoResponse {
  pageList: ITrxConSaldoItem[];
  pagination: IPagination;       
}

// ===== Api 4: Procesar pagos pasivos =====
export interface IPagosPasivosRequest {
  trx: number[];
}

export interface IPagosPasivosResponse {
  cantidad_procesado: number;
  cantidad_no_procesado: number;
}

export interface ILimpiarRegistrosResponse { 
  cantidad_eliminada: number; 
}