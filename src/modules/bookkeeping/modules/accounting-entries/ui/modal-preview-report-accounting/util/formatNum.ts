export const formatNum = (value: number | string | null | undefined) => {
  if (value === null || value === undefined) return '0.00';

  const num = Number(value);

  // 🔥 REGLA ABSOLUTA: magnitud 0 = 0 positivo
  if (!Number.isFinite(num) || Math.abs(num) === 0) {
    return '0.00';
  }

  return num.toLocaleString('es-PE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};
