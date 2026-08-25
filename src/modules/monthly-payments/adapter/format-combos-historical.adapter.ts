import { formatCurrencyValue } from "@global/utils/numberFormat";
import {
  IHistoricalReportRow,
  ISelectOption,
} from "../interface/monthly-payments-ui.interface";
import {
  IVistasPanelResponse,
  ITrxConSaldoItem,
} from "../interface/monthly-payments.interface";
import { ALL_OPTION } from "../const";

// ===== Api 1: combos =====
// Fondos -> usa codNomFondo como label y codFondo como value.
export const adaptFondoOptions = (
  data?: IVistasPanelResponse
): ISelectOption[] => {
  const fondos = (data?.ListFondosActivo ?? []).map((f) => ({
    value: String(f.codFondo),
    label: f.codNomFondo,
  }));
  return [ALL_OPTION, ...fondos];
};

// TRX -> usa descripcion como label y codigo como value.
export const adaptTrxOptions = (
  data?: IVistasPanelResponse
): ISelectOption[] => {
  const trx = (data?.ListTrxActivos ?? []).map((t) => ({
    value: String(t.codigo),
    label: t.descripcion,
  }));
  return [ALL_OPTION, ...trx];
};

// Bancos -> codBanco como value y label.
export const adaptBancoOptions = (
  data?: IVistasPanelResponse
): ISelectOption[] => {
  const bancos = (data?.ListBancoCargo ?? []).map((b) => ({
    value: b.codBanco,
    label: b.codBanco,
  }));
  return [ALL_OPTION, ...bancos];
};

// ===== Api 3: reporte histórico =====
export const formatHistoricalReportAdapter = (
  items: ITrxConSaldoItem[]
): IHistoricalReportRow[] => {
  return (items ?? []).map((item, idx) => ({
    id: `${item.fondo}-${item.trx}-${item.moneda}-${idx}`,
    fondo: item.fondo,
    nombreFondo: item.nombreFondo,
    trx: item.trx,
    banco: item.banco,
    moneda: item.moneda,
    estado: item.estado,
    motivo: item.motivo && item.motivo !== "-" ? item.motivo : "",
    monto: formatCurrencyValue(String(item.monto ?? 0)),
    saldoBanco: formatCurrencyValue(String(item.saldoBanco ?? 0)),
    provisionActual: formatCurrencyValue(String(item.provisionActual ?? 0)),
    fechaProceso: (item.fechaProceso ?? []).join(", "),
    isProcessed: (item.estado ?? "").toUpperCase() === "PROCESADO",
  }));
};
