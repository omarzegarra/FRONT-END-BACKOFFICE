type CalcValue = string | null | undefined;

const normalize = (v: CalcValue) => (v ?? "").toString().trim().toUpperCase();

/** Mapea: 'C' | 'CUADRADO' -> verde, 'N' | 'DESCUADRADO' -> rojo */
export function CalcBadge({ value }: { value: CalcValue }) {
  const v = normalize(value);

  const isCuadrado =
    v === "C" || v === "CUADRADO" || v === "SI" || v === "TRUE";

  const isDescuadrado =
    v === "N" || v === "DESCUADRADO" || v === "NO" || v === "FALSE";

  if (isCuadrado) {
    return (
      <span className="inline-flex items-center rounded-md border px-3 py-1 text-sm font-semibold
                       bg-green-100 text-green-700 border-green-200">
        Cuadrado
      </span>
    );
  }

  if (isDescuadrado) {
    return (
      <span className="inline-flex items-center rounded-md border px-3 py-1 text-sm font-semibold
                       bg-red-200 text-red-600 border-red-200">
        Descuadrado
      </span>
    );
  }

  // fallback neutro
  return (
    <span className="inline-flex items-center rounded-md border px-3 py-1 text-sm font-semibold
                     bg-gray-100 text-gray-600 border-gray-200">
      —
    </span>
  );
}
