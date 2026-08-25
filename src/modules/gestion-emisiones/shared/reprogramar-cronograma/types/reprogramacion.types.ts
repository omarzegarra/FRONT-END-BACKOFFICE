import type { TotalesObligacion } from "modules/gestion-emisiones/hooks/queries/useCronogramaTotalesQuery";

export interface ReprogramarCronogramaProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (payload: ReprogramarPayload) => Promise<void>;
  saldoInfo: SaldoReprogramacion | null | undefined;
  totales: TotalesObligacion;
  isTotalesLoading?: boolean;
  isSaldoLoading?: boolean;
  isSubmitting?: boolean;
  nemonico: string;
  emisionData?: any;
}

export interface ReprogramarPayload {
  nuevaFechaInicio: string;
  tipoInstrumento: string;
  sistemaAmortizacion: string;
  periodicidadPago?: string;
  cantidadPeriodos?: number;
  periodoInicioInteres?: number;
  tasaTea?: number;
  tipoTasa?: string;
  tipoFechaPago?: string;
  diaFijo?: string;
  precioColocacion?: number;
  cronogramaCoril?: FilaCronogramaCoril[];
  cronogramaCorilArchivoNombre?: string;
  usuario?: string;
}

export interface FormReprogramacion {
  nuevaFechaInicio: string;
  tipoFechaPago: string;
  diaFijo: string;
  periodicidadPago: string;
  cantidadPeriodos: string;
  periodoInicioInteres: string;
}

export interface SaldoReprogramacion {
  totalEmisionOriginal?: number;
  capitalPagado?: number;
  saldoCapitalPendiente?: number;
  interesPagado?: number;
  saldoInteresPendiente?: number;
  interesExigiblePendiente?: number;
  interesFuturoPendiente?: number;
  saldoObligacionPendiente?: number;
  saldoComisionPendiente?: number;
  saldoTotalPendiente?: number;
  saldoComisionBasePendiente?: number;
  totalComisionBaseOriginal?: number;
  cuotasPagadasCount?: number;
  cuotasPendientesCount?: number;
  cuotasParcialmentePagadasCount?: number;
  ultimaFechaPago?: string;
  fechaUltimaCuotaConPago?: string;
  fechaInicioCronogramaVigente?: string;
  moneda?: string;
}

export interface FilaCronogramaCoril {
  numeroCuota?: number;
  fechaPago?: string;
  amortizacion?: number;
  interes?: number;
  comisionAdministrativa?: number;
  igv?: number;
}
