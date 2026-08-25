export const getTipoCuentaLabel = (tipoCuenta: string) =>
  ({ T: "TÍTULO", M: "MOVIMIENTO" }[tipoCuenta] ?? tipoCuenta ?? "-");

export const getEstadoLabel = (estado: string) =>
  ({ B: "BORRADOR", P: "PENDIENTE", A: "APROBADO", X: "BLOQUEADA", O: "OBSOLETA" }[estado] ?? estado ?? "-");

export const H = 76;

export const getTipoMonedaLabel = (tipoMoneda: number) =>
  ({ 0: "NA", 1: "SOLES", 2: "DOLARES" }[tipoMoneda]?? tipoMoneda?? "-");

export const getCorrienteLabel = (tipoCorriente: number) =>
  ({ 1: "CORRIENTE", 2: "NO CORRIENTE"}[tipoCorriente]?? tipoCorriente?? "-");

export const getMovimientoLabel = (seUtiliza: boolean | string) => {
    if (seUtiliza === true || seUtiliza === "S") return "SI";
    if (seUtiliza === false || seUtiliza === "N") return "NO";
    return "-";
};