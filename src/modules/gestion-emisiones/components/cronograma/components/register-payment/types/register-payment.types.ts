import { adaptCronogramaConsolidado } from "modules/gestion-emisiones/adapters/cronograma.adapter";
import {
  RegistrarPagoCuotaRequest,
  TipoPago,
} from "modules/gestion-emisiones/types/cronograma.types";

export type CronogramaPeriodRow = ReturnType<
  typeof adaptCronogramaConsolidado
>[number];

export type PaymentOption = "comAdmin" | "totalAmort" | "obligacion";

export interface RegisterPaymentModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (
    payload: RegistrarPagoCuotaRequest | RegistrarPagoCuotaRequest[],
  ) => Promise<boolean>;
  periodData: CronogramaPeriodRow | null;
  nemonico: string;
  usuario: string;
  isSubmitting?: boolean;
  moneda?: string;
  monedaComision?: string;
}

export type { RegistrarPagoCuotaRequest, TipoPago };
