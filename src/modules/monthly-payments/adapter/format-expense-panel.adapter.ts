import {
  ICellValue,
  IExpensePanelRow,
  ObservationType,
} from "../interface/monthly-payments-ui.interface";
import { ISaldoPanelGastoItem } from "../interface/monthly-payments.interface";

// Normaliza pks a number[] real, venga como array o como string ("[1,2]" o "1,2").
// Evita que .length cuente caracteres cuando el backend lo envía como texto.
const normalizePks = (raw: unknown): number[] => {
  if (Array.isArray(raw)) {
    return raw.map(Number).filter((n) => !Number.isNaN(n));
  }
  if (typeof raw === "string" && raw.trim() !== "") {
    return raw
      .replace(/[[\]\s]/g, "")
      .split(",")
      .map(Number)
      .filter((n) => !Number.isNaN(n));
  }
  return [];
};

// Parsea una celda TRX. El backend marca rojo con prefijo "R|".
//   "R|1697.55" -> { value: "1697.55", isRed: true }
//   "767.32"    -> { value: "767.32",  isRed: false }
//   null        -> { value: "",        isRed: false }
export const parseCell = (raw: string | null | undefined): ICellValue => {
  if (raw === null || raw === undefined || raw === "") {
    return { value: "", isRed: false };
  }
  if (raw.startsWith("R|")) {
    return { value: raw.slice(2), isRed: true };
  }
  if (raw.startsWith("A|")) {
  // TRX: se elimina el prefijo y se muestra solo el valor, sin color.
  return { value: raw.slice(2), isRed: false };
  }
  return { value: raw, isRed: false };
};

// Convierte "dd/MM/yyyy" a Date (medianoche local).
const parseFechaCierre = (fecha: string): Date | null => {
  if (!fecha) return null;
  const [d, m, y] = fecha.split("/").map(Number);
  if (!d || !m || !y) return null;
  return new Date(y, m - 1, d);
};

// Fecha de cierre en rojo si es menor a (hoy - 1 día), es decir, más de un día atrás.
export const isFechaCierreVencida = (fecha: string): boolean => {
  const cierre = parseFechaCierre(fecha);
  if (!cierre) return false;
  const limite = new Date();
  limite.setHours(0, 0, 0, 0);
  limite.setDate(limite.getDate() - 1);
  return cierre.getTime() < limite.getTime();
};

// Saldo final negativo => rojo. Tolera separadores de miles y signo.
const isSaldoNegativo = (saldo: ICellValue): boolean => {
  if (!saldo.value) return false;
  const num = Number(saldo.value.replace(/,/g, ""));
  return !Number.isNaN(num) && num < 0;
};

// Infiere los tipos de observación a partir de los flags rojos calculados.
const inferObservations = (
  row: Omit<IExpensePanelRow, "observationTypes">
): ObservationType[] => {
  const list: ObservationType[] = [];
  if (row.fechaCierreIsRed) list.push("FECHA_CIERRE");

  const trxRed =
    row.comAdm.isRed ||
    row.comAdmDeuda.isRed ||
    row.valoriz.isRed ||
    row.contrib.isRed ||
    row.custodia.isRed ||
    row.tasaSmv.isRed ||
    row.auditoria.isRed ||
    row.vigilancia.isRed ||
    row.repOblig.isRed ||
    row.garantia.isRed ||
    row.fidGarantia.isRed;
  if (trxRed) list.push("PROVISION_INSUFICIENTE");

  if (row.saldoFinalIsRed) list.push("SALDO_INSUFICIENTE");
  return list;
};

export const formatExpensePanelAdapter = (
  items: ISaldoPanelGastoItem[]
): IExpensePanelRow[] => {
  return (items ?? []).map((item, idx) => {
    const saldoFinal = parseCell(item.saldoFinal);
    const base: Omit<IExpensePanelRow, "observationTypes"> = {
      id: `${item.codFondo}-${item.codMoneda}-${item.bancoCargo}-${item.fechaCierre}-${idx}`,
      codFondo: item.codFondo,
      nombreFondo: item.nombreFondo,
      fechaCierre: item.fechaCierre,
      fechaCierreIsRed: isFechaCierreVencida(item.fechaCierre),
      codMoneda: item.codMoneda,
      bancoCargo: item.bancoCargo,
      comAdm: parseCell(item.comAdm),
      comAdmDeuda: parseCell(item.comAdmDeuda),
      valoriz: parseCell(item.valoriz),
      contrib: parseCell(item.contrib),
      custodia: parseCell(item.custodia),
      tasaSmv: parseCell(item.tasaSmv),
      auditoria: parseCell(item.auditoria),
      vigilancia: parseCell(item.vigilancia),
      repOblig: parseCell(item.repOblig),
      garantia: parseCell(item.garantia),
      fidGarantia: parseCell(item.fidGarantia),
      saldoBanco: parseCell(item.saldoBanco),
      saldoFinal,
      saldoFinalIsRed: isSaldoNegativo(saldoFinal),
      observaciones: item.observaciones,
      hasObservations:
        (item.observaciones ?? "").toUpperCase().includes("CON"),
      pks: normalizePks(item.pks),
    };

    return { ...base, observationTypes: inferObservations(base) };
  });
};
