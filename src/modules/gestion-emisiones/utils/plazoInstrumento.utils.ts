export type ErrorPlazoInstrumento =
  | "FECHA_EMISION_INVALIDA"
  | "FECHA_VENCIMIENTO_INVALIDA"
  | "W_REQUIERE_MAS_DE_UN_ANIO"
  | "QD_SUPERA_UN_ANIO";

export interface ResultadoPlazoInstrumento {
  error: ErrorPlazoInstrumento | null;
  plazoDias: number | null;
}

export const obtenerMensajeErrorPlazoInstrumento = (
  resultado: ResultadoPlazoInstrumento,
): string | null => {
  switch (resultado.error) {
    case "FECHA_EMISION_INVALIDA":
      return "No se pudo identificar una fecha de emisión válida para calcular el plazo.";
    case "FECHA_VENCIMIENTO_INVALIDA":
      return "No se pudo identificar una fecha de vencimiento válida para calcular el plazo.";
    case "W_REQUIERE_MAS_DE_UN_ANIO":
      return `Para Bono Titulizado, la fecha de vencimiento debe ser posterior a un año. Plazo calculado: ${resultado.plazoDias} días.`;
    case "QD_SUPERA_UN_ANIO":
      return `Para ICP y Bono de Descuento, la fecha de vencimiento debe ser anterior o igual a un año. Plazo calculado: ${resultado.plazoDias} días.`;
    default:
      return null;
  }
};

export const normalizarFechaCalendario = (valor: unknown): Date | null => {
  if (valor instanceof Date && !Number.isNaN(valor.getTime())) {
    return new Date(
      Date.UTC(valor.getUTCFullYear(), valor.getUTCMonth(), valor.getUTCDate()),
    );
  }

  const arreglo = Array.isArray(valor) ? valor : null;
  const objeto =
    valor && typeof valor === "object" && !arreglo
      ? (valor as { year?: unknown; month?: unknown; day?: unknown })
      : null;
  const texto = typeof valor === "string" ? valor.trim() : "";
  const iso = texto.match(/^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/);
  const local = texto.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  const partes =
    arreglo?.length === 3
      ? [Number(arreglo[0]), Number(arreglo[1]), Number(arreglo[2])]
      : objeto
        ? [Number(objeto.year), Number(objeto.month), Number(objeto.day)]
        : iso
          ? [Number(iso[1]), Number(iso[2]), Number(iso[3])]
          : local
            ? [Number(local[3]), Number(local[2]), Number(local[1])]
            : null;

  if (!partes) return null;
  const [anio, mes, dia] = partes;
  const fecha = new Date(Date.UTC(anio, mes - 1, dia));
  return fecha.getUTCFullYear() === anio &&
    fecha.getUTCMonth() === mes - 1 &&
    fecha.getUTCDate() === dia
    ? fecha
    : null;
};

const obtenerAniversario = (fechaEmision: Date): Date => {
  const anio = fechaEmision.getUTCFullYear() + 1;
  const mes = fechaEmision.getUTCMonth();
  const ultimoDiaMes = new Date(Date.UTC(anio, mes + 1, 0)).getUTCDate();

  return new Date(
    Date.UTC(anio, mes, Math.min(fechaEmision.getUTCDate(), ultimoDiaMes)),
  );
};

export const evaluarPlazoCalendarioInstrumento = ({
  tipoInstrumento,
  fechaEmision,
  fechaVencimiento,
}: {
  tipoInstrumento: unknown;
  fechaEmision: unknown;
  fechaVencimiento: unknown;
}): ResultadoPlazoInstrumento => {
  const emision = normalizarFechaCalendario(fechaEmision);
  if (!emision) return { error: "FECHA_EMISION_INVALIDA", plazoDias: null };

  const vencimiento = normalizarFechaCalendario(fechaVencimiento);
  if (!vencimiento) {
    return { error: "FECHA_VENCIMIENTO_INVALIDA", plazoDias: null };
  }

  const plazoDias = Math.round(
    (vencimiento.getTime() - emision.getTime()) / (1000 * 60 * 60 * 24),
  );
  const aniversario = obtenerAniversario(emision);
  const tipo = String(tipoInstrumento ?? "")
    .trim()
    .toUpperCase();

  if (tipo === "W" && vencimiento.getTime() <= aniversario.getTime()) {
    return { error: "W_REQUIERE_MAS_DE_UN_ANIO", plazoDias };
  }
  if (
    (tipo === "Q" || tipo === "D") &&
    vencimiento.getTime() > aniversario.getTime()
  ) {
    return { error: "QD_SUPERA_UN_ANIO", plazoDias };
  }

  return { error: null, plazoDias };
};
