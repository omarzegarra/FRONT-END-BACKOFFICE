const normalizarNumero = (valor: unknown): number | null => {
  if (valor === "" || valor == null) return null;
  const numero = Number(valor);
  return Number.isFinite(numero) ? numero : null;
};

const normalizarFecha = (valor: unknown): string | null => {
  if (!valor) return null;
  if (typeof valor === "string") {
    const fechaLatina = valor.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (fechaLatina) {
      return `${fechaLatina[3]}-${fechaLatina[2].padStart(2, "0")}-${fechaLatina[1].padStart(2, "0")}`;
    }
  }
  const fecha = valor instanceof Date ? valor : new Date(String(valor));
  if (Number.isNaN(fecha.getTime())) return null;

  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");
  return `${anio}-${mes}-${dia}`;
};

/**
 * Identifica los términos que vuelven obsoletas las fechas, amortizaciones o
 * intereses de un Excel CORIL. La comisión no forma parte de la huella porque
 * el backend la recalcula por cuota al guardar el cronograma.
 */
export const crearHuellaCronogramaCoril = (datos: any): string =>
  JSON.stringify({
    tipoMoneda: String(datos?.tipoMoneda ?? ""),
    tipoInstrumento: String(datos?.tipoInstrumento ?? ""),
    cantidadValores: normalizarNumero(datos?.cantidadValores),
    valorNominal: normalizarNumero(datos?.valorNominal),
    totalEmision: normalizarNumero(datos?.totalEmision),
    tipoTasa: String(datos?.tipoTasa ?? ""),
    porcentajeTasa: normalizarNumero(datos?.porcentajeTasa),
    fechaEmision: normalizarFecha(datos?.fechaEmision),
    sistemaAmortizacion: String(datos?.sistemaAmortizacion ?? ""),
    cantidadPeriodos: normalizarNumero(datos?.cantidadPeriodos),
    periodoInicioInteres: normalizarNumero(datos?.periodoInicioInteres) ?? 1,
  });
