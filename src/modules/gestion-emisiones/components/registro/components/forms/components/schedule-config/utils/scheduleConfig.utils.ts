import {
  evaluarPlazoCalendarioInstrumento,
  normalizarFechaCalendario,
  obtenerMensajeErrorPlazoInstrumento,
} from "modules/gestion-emisiones/utils/plazoInstrumento.utils";
import type { FilaCronogramaCoril } from "../types/scheduleConfig.types";

const DIAS_POR_PERIODO: Record<string, number> = {
  mensual: 30,
  trimestral: 90,
  semestral: 180,
  anual: 360,
};

const PERIODOS_POR_ANIO: Record<string, number> = {
  mensual: 12,
  trimestral: 4,
  semestral: 2,
  anual: 1,
};

export const calcularDiasPlazo = (
  periodicidadPago: string,
  cantidadPeriodos: number,
) => (DIAS_POR_PERIODO[periodicidadPago] ?? 30) * cantidadPeriodos;

export const calcularTasaPeriodo = (
  tasaDecimal: number,
  tipoTasa: string,
  periodicidadPago: string,
): number => {
  const periodosAnio = PERIODOS_POR_ANIO[periodicidadPago] ?? 12;

  switch (tipoTasa) {
    case "TEA":
      return Math.pow(1 + tasaDecimal, 1 / periodosAnio) - 1;
    case "TNA":
      return (tasaDecimal * (DIAS_POR_PERIODO[periodicidadPago] ?? 30)) / 360;
    case "TEM":
      return Math.pow(1 + tasaDecimal, 12 / periodosAnio) - 1;
    case "TNM":
      return (tasaDecimal / 12) * (12 / periodosAnio);
    default:
      return 0;
  }
};

export const validarArchivoExcel = (archivo: File): string | null =>
  !archivo.name.toLowerCase().endsWith(".xlsx")
    ? "Selecciona un archivo Excel con extensión .xlsx."
    : archivo.size === 0
      ? "El archivo Excel está vacío. Descarga nuevamente la plantilla e inténtalo otra vez."
      : archivo.size > 5 * 1024 * 1024
        ? "El archivo Excel supera el tamaño máximo permitido de 5 MB."
        : null;

export const validarPlazoCronogramaCoril = (
  tipoInstrumento: string,
  fechaEmision: unknown,
  filas: FilaCronogramaCoril[],
): string | null => {
  const vencimiento = filas
    .filter((fila) => Number(fila.numeroCuota) > 0)
    .map((fila) => normalizarFechaCalendario(fila.fechaPago))
    .filter((fecha): fecha is Date => fecha !== null)
    .reduce<Date | null>(
      (maxima, fecha) =>
        !maxima || fecha.getTime() > maxima.getTime() ? fecha : maxima,
      null,
    );

  return obtenerMensajeErrorPlazoInstrumento(
    evaluarPlazoCalendarioInstrumento({
      tipoInstrumento,
      fechaEmision,
      fechaVencimiento: vencimiento,
    }),
  );
};
