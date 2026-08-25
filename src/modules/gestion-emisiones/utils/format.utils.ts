export const formatMontoConSimbolo = (
  amount: number | null | undefined,
  currency: "PEN" | "USD",
): string =>
  `${currency === "USD" ? "$" : "S/"} ${(amount ?? 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const formatMontoMoneda = (
  value: number,
  currency: string = "PEN",
): string =>
  new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency,
  }).format(value);

export const formatMontoPlain = (value: number): string =>
  new Intl.NumberFormat("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

export const normalizarMoneda = (
  mon01?: string | number | null,
): "USD" | "PEN" => {
  const valor = String(mon01 ?? "")
    .trim()
    .toUpperCase();
  if (
    valor === "2" ||
    valor === "02" ||
    valor === "USD" ||
    valor === "DOLARES" ||
    valor === "DÓLARES"
  ) {
    return "USD";
  }
  return "PEN";
};

export const simboloMoneda = (moneda: string): string =>
  moneda === "USD" ? "$" : "S/";

export const formatMontoJunto = (
  value: number,
  moneda: string = "PEN",
): string => `${simboloMoneda(moneda)}${formatMontoPlain(value)}`;
