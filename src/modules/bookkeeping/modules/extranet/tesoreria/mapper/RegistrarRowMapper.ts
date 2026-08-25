import { InstruccionResponse, RegistrarRow } from "../interfaces/tesoreria.interface"

export const mapToRegistrarRow = (data: InstruccionResponse[]): RegistrarRow[] => {
  return data.map(i => ({
    id: i.instruccionId,
    fideicomisoId: i.fideicomisoId,
    instruccion: i.tipoOperacion === "EXTERIOR" ? "Transferencia exterior" : i.instruccion,
    fechaRegistro: new Date(i.fechaRegistro + "T00:00:00").toLocaleDateString("es-PE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    }),
    bancoCargo: i.bancoCargo,
    cuentaCargo: i.cuentaCargo,
    beneficiario: i.beneficiario,
    cuentaDestino: i.cuentaDestino,
    moneda: mapMoneda(i.moneda),
    monto: i.monto,
    estado: mapEstado(i.estado),
    esMasivo: i.esMasivo,
    documentoId: i.documentoId,
    esExtranet: i.esExtranet,
    instruccionIdExtranet: i.instruccionIdExtranet,
    estadoTesoreria: mapEstado(i.estadoTesoreria),
    voucherId: i.voucherId,
    nombrePatrimonio: i.nombrePatrimonio,
    estadoProcesamiento: i.estadoProcesamiento,
    numeroIntento: i.numeroIntento,
    puedeReprocesar: i.puedeReprocesar,
    tipoOperacion: i.tipoOperacion,
    tipoCambio: i.tipoCambio,
    montoDestino: i.montoDestino,
    referencia: i.referencia,
    fechaEmisionCheque: i.fechaEmisionCheque,
    fechaCobroCheque: i.fechaCobroCheque
  }))
}

const mapMoneda = (moneda: string): "Soles" | "Dólares" => {
  if (moneda === "Soles") return "Soles"
  return "Dólares"
}

const mapEstado = (estado: string): "Registrado" | "Aprobado" | "Rechazado" => {

  if (estado === "Registrado") return "Registrado"
  if (estado === "Pagado") return "Aprobado"
  if (estado === "Rechazado") return "Rechazado"

  return "Registrado"
}
