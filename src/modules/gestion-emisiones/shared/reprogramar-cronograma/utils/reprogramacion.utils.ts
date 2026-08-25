import type { FilaCronogramaCoril } from "../types/reprogramacion.types";
import {
  evaluarPlazoCalendarioInstrumento,
  normalizarFechaCalendario,
  obtenerMensajeErrorPlazoInstrumento,
} from "modules/gestion-emisiones/utils/plazoInstrumento.utils";

export { normalizarFechaCalendario as normalizarFecha };

interface ConfiguracionEmisionOriginal {
  anioEmision?: unknown;
  mesEmision?: unknown;
  diaEmision?: unknown;
}

export const obtenerFechaEmisionOriginal = (
  configuracion?: ConfiguracionEmisionOriginal | null,
): string | null => {
  const anio = Number(configuracion?.anioEmision);
  const mes = Number(configuracion?.mesEmision);
  const dia = Number(configuracion?.diaEmision);
  if (
    !Number.isInteger(anio) ||
    !Number.isInteger(mes) ||
    !Number.isInteger(dia)
  ) {
    return null;
  }

  const fecha = new Date(Date.UTC(anio, mes - 1, dia));
  if (
    fecha.getUTCFullYear() !== anio ||
    fecha.getUTCMonth() !== mes - 1 ||
    fecha.getUTCDate() !== dia
  ) {
    return null;
  }

  return [
    String(anio).padStart(4, "0"),
    String(mes).padStart(2, "0"),
    String(dia).padStart(2, "0"),
  ].join("-");
};

export const obtenerFechaMasReciente = (...valores: unknown[]): Date | null =>
  valores
    .map(normalizarFechaCalendario)
    .filter((fecha): fecha is Date => fecha !== null)
    .reduce<Date | null>(
      (maxima, fecha) =>
        !maxima || fecha.getTime() > maxima.getTime() ? fecha : maxima,
      null,
    );

export const obtenerFechaMinimaReprogramacion = ({
  ultimaFechaPago,
  fechaInicioCronogramaVigente,
}: {
  ultimaFechaPago: unknown;
  fechaInicioCronogramaVigente: unknown;
}): Date | null => {
  const ultimoPago = normalizarFechaCalendario(ultimaFechaPago);
  if (ultimoPago) {
    const siguienteDia = new Date(ultimoPago.getTime());
    siguienteDia.setUTCDate(siguienteDia.getUTCDate() + 1);
    return siguienteDia;
  }
  return normalizarFechaCalendario(fechaInicioCronogramaVigente);
};

export const validarFechaInicioReprogramacion = ({
  fechaInicio,
  ultimaFechaPago,
  fechaInicioCronogramaVigente,
}: {
  fechaInicio: unknown;
  ultimaFechaPago: unknown;
  fechaInicioCronogramaVigente: unknown;
}): string | null => {
  const inicio = normalizarFechaCalendario(fechaInicio);
  if (!inicio) return "Selecciona una fecha de emisión válida.";

  const ultimoPago = normalizarFechaCalendario(ultimaFechaPago);
  if (ultimoPago && inicio.getTime() > ultimoPago.getTime()) return null;
  if (!ultimoPago) {
    const inicioVigente = normalizarFechaCalendario(
      fechaInicioCronogramaVigente,
    );
    if (!inicioVigente || inicio.getTime() >= inicioVigente.getTime()) {
      return null;
    }
    const fechaVigenteFormateada = [
      String(inicioVigente.getUTCDate()).padStart(2, "0"),
      String(inicioVigente.getUTCMonth() + 1).padStart(2, "0"),
      inicioVigente.getUTCFullYear(),
    ].join("/");
    return `Como no existen pagos registrados, la fecha de emisión de la reprogramación debe ser igual o posterior al inicio del cronograma vigente (${fechaVigenteFormateada}).`;
  }

  const fechaFormateada = [
    String(ultimoPago.getUTCDate()).padStart(2, "0"),
    String(ultimoPago.getUTCMonth() + 1).padStart(2, "0"),
    ultimoPago.getUTCFullYear(),
  ].join("/");
  return `La fecha de emisión de la reprogramación debe ser posterior a la última fecha pagada (${fechaFormateada}).`;
};

export const SISTEMAS_AMORTIZACION: Record<string, string> = {
  FR: "frances",
  AL: "aleman",
  AM: "americano",
  CO: "coril",
  PE: "excel",
};

export const formatCurrency = (value?: number) =>
  value == null
    ? "-"
    : value.toLocaleString("es-PE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });

export const validarCronogramaCorilReprogramado = ({
  filas,
  cantidadEsperada,
  fechaInicio,
  fechaEmisionOriginal,
  tipoInstrumento,
  periodoInicioInteres,
}: {
  filas: FilaCronogramaCoril[];
  cantidadEsperada: number;
  fechaInicio: string;
  fechaEmisionOriginal: unknown;
  tipoInstrumento: string;
  periodoInicioInteres: number;
}): string | null => {
  const cuotas = filas.filter((fila) => Number(fila.numeroCuota) > 0);
  if (cuotas.length !== cantidadEsperada) {
    return `La plantilla contiene ${cuotas.length} cuotas y se indicaron ${cantidadEsperada}. Descarga la plantilla correcta e inténtalo nuevamente.`;
  }
  if (
    !Number.isInteger(periodoInicioInteres) ||
    periodoInicioInteres < 1 ||
    periodoInicioInteres > cantidadEsperada
  ) {
    return "La cuota de inicio de interés debe estar entre 1 y la cantidad de cuotas.";
  }
  const cuotaConInteresInvalido = cuotas.find(
    (fila) =>
      Number(fila.numeroCuota) < periodoInicioInteres &&
      Math.abs(Number(fila.interes ?? 0)) > 0.000001,
  );
  if (cuotaConInteresInvalido) {
    return `La cuota ${cuotaConInteresInvalido.numeroCuota} debe tener interés en 0.00 porque el cálculo inicia desde la cuota ${periodoInicioInteres}.`;
  }
  const inicio = normalizarFechaCalendario(fechaInicio);
  const original = normalizarFechaCalendario(fechaEmisionOriginal);
  if (!inicio || !original) {
    return "No se pudo validar la fecha de inicio de la reprogramación.";
  }
  const cuotaCero = filas.find((fila) => Number(fila.numeroCuota) === 0);
  const fechaPlantilla = normalizarFechaCalendario(cuotaCero?.fechaPago);
  if (!fechaPlantilla || fechaPlantilla.getTime() !== inicio.getTime()) {
    return "La fecha de emisión del Excel no coincide con la nueva fecha de inicio. Descarga una nueva plantilla antes de continuar.";
  }
  const fechas = cuotas.map((fila) =>
    normalizarFechaCalendario(fila.fechaPago),
  );
  if (fechas.some((fecha) => fecha === null)) {
    return "La plantilla contiene una fecha de pago inválida.";
  }
  const vencimiento = fechas.reduce<Date | null>(
    (maxima, fecha) =>
      !maxima || (fecha as Date).getTime() > maxima.getTime()
        ? (fecha as Date)
        : maxima,
    null,
  );
  if (fechas.some((fecha) => (fecha as Date).getTime() <= inicio.getTime())) {
    return "Todas las fechas de pago deben ser posteriores a la nueva fecha de inicio.";
  }
  if (!vencimiento)
    return "La plantilla no contiene una fecha de vencimiento válida.";
  const resultadoPlazo = evaluarPlazoCalendarioInstrumento({
    tipoInstrumento,
    fechaEmision: original,
    fechaVencimiento: vencimiento,
  });
  return obtenerMensajeErrorPlazoInstrumento(resultadoPlazo);
};
