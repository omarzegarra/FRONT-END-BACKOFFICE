"use client"

import { XMarkIcon } from "@heroicons/react/24/outline"
import { TipoRegistro } from "../../../registrar/types/registro-type"

interface Props {
  show: boolean
  detalle: any
  loading: boolean
  tipo: TipoRegistro
  onClose: () => void
  onPreview: (id?: number,
    base64?: string,
    nombre?: string) => void
  formatMonto: (m: number) => string
}

const Item = ({ label, value }: any) => (
  <div className="flex items-start gap-3">

    <div className="w-9 h-9 flex-shrink-0 bg-gray-100 rounded-lg flex items-center justify-center">
      <div className="w-3 h-3 bg-gray-400 rounded-sm" />
    </div>

    <div className="flex flex-col">
      <p className="text-[11px] text-gray-400 uppercase tracking-wide">
        {label}
      </p>
      <div className="text-sm font-semibold text-gray-800 leading-tight">
        {value}
      </div>
    </div>

  </div>
)

const getTitulo = (tipo: string) => {
  if (tipo === "SERVICIO") return "Servicios"
  if (tipo === "INSTITUCION") return "Instituciones"
  if (tipo === "ENTRE_CUENTAS") return "Beneficiario propio"
  if (tipo === "EXTERIOR") return "Transferencia al exterior"
  if (tipo === "CHEQUE") return "Cheque"
  return "Beneficiarios"
}

const formatFecha = (fecha?: string | null) => {
  if (!fecha) return "-"
  return new Date(`${fecha}T00:00:00`).toLocaleDateString("es-PE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  })
}

const formatMoneda = (moneda: string, monto: number) => {
  const symbol = moneda === "Soles" ? "S/." : "$"
  return `${symbol} ${monto.toLocaleString("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`
}

const TesoreriaDetalleModal: React.FC<Props> = ({
  show,
  detalle,
  loading,
  tipo,
  onClose,
  onPreview,
  formatMonto
}) => {

  if (!show) return null

  const grouped = detalle?.beneficiarioExtranetList?.reduce((acc: any, item: any) => {
    const tipo = item.tipoInstruccion || "INSTRUCCION"
    if (!acc[tipo]) acc[tipo] = []
    acc[tipo].push(item)
    return acc
  }, {})

  const order = ["SERVICIO", "INSTITUCION", "ENTRE_CUENTAS", "EXTERIOR", "INSTRUCCION"]
  const isEntreCuentas =
    tipo === "ENTRE_CUENTAS" ||
    detalle?.tipoOperacion === "ENTRE_CUENTAS"
  const isExterior =
    tipo === "EXTERIOR" ||
    detalle?.tipoOperacion === "EXTERIOR"
  const isCheque = tipo === "EMISION_CHEQUE" || detalle?.instruccion === "Cheque"

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-start z-50 p-4 overflow-y-auto">

      <div className="bg-white rounded-2xl w-full max-w-[700px] mt-10 shadow-xl relative max-h-[85vh] flex flex-col">

        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-700"
        >
          <XMarkIcon className="w-5" />
        </button>

        {loading ? (
          <div className="p-10 text-center">Cargando...</div>
        ) : detalle && (
          <>
            <div className="p-8 border-b">

              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Detalle
              </h2>

              <div className="flex justify-between items-center">

                <div className="text-sm">
                  Nº Transacción:
                  <span className="font-bold ml-1">
                    {detalle.id}
                  </span>
                </div>

                <span className="px-4 py-1 rounded-lg text-sm bg-blue-100 text-blue-700 font-medium">
                  {detalle.estadoTesoreria}
                </span>

              </div>

            </div>

            {/* CONTENIDO SCROLLABLE */}
            <div className="flex-1 overflow-y-auto pb-6">
              <div className="p-8">

                <div className="grid grid-cols-2 gap-8">

                  <Item label="Fecha de gestión" value={detalle.fechaRegistro} />

                  {!isEntreCuentas && (
                    <Item
                      label="Carta adjunta"
                      value={
                        <button
                          onClick={() => {
                            if (detalle.esExtranet) {
                              onPreview(null, detalle.documentoBase64, detalle.documentoNombre)
                            } else {
                              onPreview(detalle.documentoId)
                            }
                          }}
                          className="text-blue-600 underline hover:text-blue-800"
                        >
                          {detalle.nombreArchivo || "Documento.pdf"}
                        </button>
                      }
                    />
                  )}

                  <Item label="Cta origen" value={detalle.cuentaCargo} />
                  <Item label="Originador" value={detalle.originador} />

                  {(tipo === "INSTRUCCION" || isEntreCuentas) && (
                    <>
                      <Item label="Cta destino" value={detalle.cuentaDestino} />
                      <Item label="Beneficiario" value={detalle.beneficiario} />
                    </>
                  )}

                  {isEntreCuentas && (
                    <>
                      <Item
                        label="Tipo de cambio"
                        value={detalle.tipoCambio ? Number(detalle.tipoCambio).toFixed(4) : "No aplica"}
                      />
                      <Item
                        label="Monto destino"
                        value={
                          <span className="font-semibold">
                            {detalle.montoDestino != null
                              ? formatMonto(Number(detalle.montoDestino))
                              : "-"}
                          </span>
                        }
                      />
                      <Item label="Referencia" value={detalle.referencia || "-"} />
                    </>
                  )}

                  {isCheque && (
                    <>
                      <Item label="Beneficiario" value={detalle.beneficiario} />
                      <Item label="Fecha de emision" value={formatFecha(detalle.fechaEmisionCheque)} />
                      <Item label="Fecha de cobro" value={formatFecha(detalle.fechaCobroCheque)} />
                    </>
                  )}

                  {isExterior && (
                    <>
                      <Item label="Banco grupo" value={detalle.exteriorBancoGrupo || "-"} />
                      <Item label="Codigo gasto" value={detalle.exteriorCodigoGasto || "-"} />
                      <Item label="Banco destino" value={detalle.exteriorBancoNombre || "-"} />
                      <Item
                        label="Codigo banco"
                        value={[detalle.exteriorBancoCodigoTipo, detalle.exteriorBancoCodigo].filter(Boolean).join(" ") || "-"}
                      />
                      <Item label="Pais / ciudad banco" value={[detalle.exteriorBancoPais, detalle.exteriorBancoCiudad].filter(Boolean).join(" / ") || "-"} />
                      <Item label="Intermediario" value={detalle.exteriorUsaIntermediario ? "Si" : "No"} />
                      {detalle.exteriorUsaIntermediario && (
                        <>
                          <Item label="Banco intermediario" value={detalle.exteriorIntermediarioBancoNombre || "-"} />
                          <Item
                            label="Codigo intermediario"
                            value={[detalle.exteriorIntermediarioCodigoTipo, detalle.exteriorIntermediarioCodigo].filter(Boolean).join(" ") || "-"}
                          />
                        </>
                      )}
                    </>
                  )}

                  {(tipo === "SERVICIO" || tipo === "INSTITUCION") && (
                    <Item label="Beneficiario" value={detalle.beneficiario} />
                  )}

                  <Item label="Moneda" value={detalle.moneda} />

                  <Item
                    label="Monto"
                    value={
                      <span className="font-semibold">
                        {detalle.moneda === "Soles" ? "S/ " : "$ "}
                        {formatMonto(detalle.monto)}
                      </span>
                    }
                  />

                </div>

              </div>
              {/* LISTA AGRUPADA */}
              {grouped && Object.entries(grouped)
                .sort(([a], [b]) => order.indexOf(a) - order.indexOf(b))
                .map(([tipoGrupo, items]: any) => (

                  <div key={tipoGrupo} className="mt-8 px-8 pt-6 border-t border-gray-100">

                    <h3 className="text-sm font-semibold text-gray-800 mb-4">
                      {getTitulo(tipoGrupo)}
                    </h3>

                    <div className="space-y-3 max-h-[260px] overflow-y-auto pr-2">

                      {items.map((item: any, index: number) => (

                        <div
                          key={index}
                          className="border border-gray-200 rounded-xl p-5 bg-white shadow-md hover:shadow-lg transition"
                        >

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">

                            {/* SERVICIO */}
                            {tipoGrupo === "SERVICIO" && (
                              <>
                                <Item label="Razón Social" value={item.razonSocial} />
                                <Item label="Código Servicio" value={item.nroCuenta} />
                                <Item label="Nro Suministro" value={item.nroSuministro} />
                                <Item label="Moneda" value={item.moneda} />
                                <Item label="Monto" value={formatMoneda(item.moneda, item.monto)} />
                              </>
                            )}

                            {/* INSTRUCCION */}
                            {tipoGrupo === "INSTRUCCION" && (
                              <>
                                <Item label="Nombre" value={item.razonSocial} />
                                <Item label="Nro Cuenta" value={item.nroCuenta} />
                                <Item label="Banco" value={item.nombreBanco} />
                                <Item label="Tipo Cuenta" value={item.tipoCuenta} />
                                <Item label="Moneda" value={item.moneda} />
                                <Item label="Monto" value={formatMoneda(item.moneda, item.monto)} />
                              </>
                            )}

                            {/* INSTITUCION */}
                            {tipoGrupo === "INSTITUCION" && (
                              <>
                                <Item label="Razón Social" value={item.razonSocial} />
                                <Item label="Nro Cuenta" value={item.nroCuenta} />
                                <Item label="Banco" value={item.nombreBanco} />
                                <Item label="Moneda" value={item.moneda} />
                                <Item label="Monto" value={formatMoneda(item.moneda, item.monto)} />
                              </>
                            )}

                            {/* ENTRE CUENTAS */}
                            {tipoGrupo === "ENTRE_CUENTAS" && (
                              <>
                                <Item label="Nombre" value={item.razonSocial} />
                                <Item label="Nro Cuenta" value={item.nroCuenta} />
                                <Item label="Banco" value={item.nombreBanco} />
                                <Item label="Moneda destino" value={item.moneda} />
                                <Item label="Monto destino" value={formatMoneda(item.moneda, item.monto)} />
                              </>
                            )}

                            {/* EXTERIOR */}
                            {tipoGrupo === "EXTERIOR" && (
                              <>
                                <Item label="Beneficiario" value={item.razonSocial} />
                                <Item label="Cuenta destino" value={item.nroCuenta} />
                                <Item label="Formato cuenta" value={item.formatoCuenta || "-"} />
                                <Item label="Direccion" value={item.direccion || "-"} />
                                <Item label="Pais / ciudad" value={[item.pais, item.ciudad].filter(Boolean).join(" / ") || "-"} />
                                <Item label="Banco" value={item.nombreBanco} />
                                <Item label="Moneda" value={item.moneda} />
                                <Item label="Monto" value={formatMoneda(item.moneda, item.monto)} />
                              </>
                            )}

                            {/* CHEQUE */}
                            {tipoGrupo === "CHEQUE" && (
                              <>
                                <Item label="Beneficiario" value={item.razonSocial} />
                                <Item label="Tipo documento" value={item.tipoDocumento || "-"} />
                                <Item label="Documento" value={item.numeroDocumento || "-"} />
                                <Item label="Monto" value={formatMoneda(item.moneda, item.monto)} />
                              </>
                            )}

                          </div>

                        </div>

                      ))}

                    </div>

                  </div>
                ))}

            </div>

            <div className="p-6 flex justify-end bg-white border-t border-gray-100 shadow-[0_-2px_8px_rgba(0,0,0,0.03)]">
              <button
                onClick={onClose}
                className="px-6 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Cerrar
              </button>
            </div>
          </>
        )}

      </div>

    </div>
  )
}

export default TesoreriaDetalleModal
