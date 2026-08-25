export type MonedaFilter = "PEN" | "USD";

const MONEDA_SOLES = new Set(["1", "SOL", "SOLES", "PEN", "S/"]);
const MONEDA_DOLARES = new Set(["2", "USD", "DOLARES", "DÓLARES", "US", "$"]);

export const normalizarMoneda = (
  moneda?: string | null,
): MonedaFilter | null => {
  if (!moneda) return null;
  const valor = String(moneda).trim().toUpperCase();
  if (MONEDA_SOLES.has(valor)) return "PEN";
  if (MONEDA_DOLARES.has(valor)) return "USD";
  return null;
};

export const SIMBOLO_MONEDA: Record<string, string> = {
  "1": "S/",
  "2": "$",
  soles: "S/",
  usd: "$",
  SOL: "S/",
  USD: "$",
  Soles: "S/",
  Dolares: "$",
  Dólares: "$",
};

export const obtenerSimboloMoneda = (tipoMoneda?: string): string =>
  tipoMoneda ? (SIMBOLO_MONEDA[tipoMoneda] ?? "") : "";
