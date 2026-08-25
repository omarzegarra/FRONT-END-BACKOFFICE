import { RegistrarRow } from "../interfaces/tesoreria.interface"
import { EyeIcon, ChevronDownIcon, DocumentTextIcon } from "@heroicons/react/24/outline"
import { getBankLogo } from "modules/bookkeeping/modules/provisiones/const/bankLogoMap"
import { useState } from "react"
import { toast } from "react-toastify"
import { descargarDocumentos, obtenerDocumento, obtenerDocumentoExtranet, obtenerDocumentosDisponibles } from "../service/tesoreria.service"
import UploadIcon from "@global/icons/modules/UploadIcon"
import { ArrowPathIcon } from "@heroicons/react/24/solid"

interface Props {
  rows: RegistrarRow[]
  selected: string[]
  toggleSelect: (key: string) => void
  toggleSelectAll: () => void
  onVerDetalle: (row: RegistrarRow) => void
  onSubirVoucher: (row: RegistrarRow) => void
  onPreviewVoucher: (row: RegistrarRow) => void
  getKey: (r: RegistrarRow) => string
}

export const TesoreriaTable: React.FC<Props> = ({
  rows,
  selected,
  toggleSelect,
  toggleSelectAll,
  onVerDetalle,
  onSubirVoucher,
  onPreviewVoucher,
  getKey
}) => {

  const [monedaFilter, setMonedaFilter] = useState<string | null>(null)
  const [estadoFilter, setEstadoFilter] = useState<string | null>(null)

  const [showMoneda, setShowMoneda] = useState(false)
  const [showEstado, setShowEstado] = useState(false)

  const [showDocumentosModal, setShowDocumentosModal] =
    useState(false)

  const [documentosDisponibles, setDocumentosDisponibles] =
    useState<any[]>([])

  const [documentosSeleccionados, setDocumentosSeleccionados] =
    useState<number[]>([])

  const [loadingDocumentos, setLoadingDocumentos] =
    useState(false)

  const [downloadingDocumentos, setDownloadingDocumentos] =
    useState(false)

  const [rowDocumento, setRowDocumento] =
    useState<RegistrarRow | null>(null)

  const monedas = [...new Set(rows.map(r => r.moneda))]
  const estados = [...new Set(rows.map(r => r.estado))]

  const debeAbrirModalDocumentos = (row: RegistrarRow) =>
    row.esMasivo || row.instruccion === "Cheque"

  const filteredRows = rows.filter(r => {
    if (monedaFilter && r.moneda !== monedaFilter) return false
    if (estadoFilter && r.estado !== estadoFilter) return false
    return true
  })


  const visibleKeys = filteredRows.map(getKey)

  const allVisibleSelected =
    visibleKeys.length > 0 &&
    visibleKeys.every(k => selected.includes(k))

  const descargarArchivo = (doc: any) => {

    const byteCharacters = atob(doc.base64)
    const byteNumbers = new Array(byteCharacters.length)

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i)
    }

    const blob = new Blob([new Uint8Array(byteNumbers)], {
      type: doc.tipoContenido,
    })

    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = doc.nombreOriginal
    link.click()
  }

  const descargarArchivoExtranet = (base64: string, nombre: string) => {

    const byteCharacters = atob(base64)
    const byteNumbers = new Array(byteCharacters.length)

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i)
    }

    const blob = new Blob([new Uint8Array(byteNumbers)], {
      type: "application/octet-stream",
    })

    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = nombre
    link.click()
  }

  const abrirModalDocumentos = async (
    row: RegistrarRow
  ) => {

    try {

      setShowDocumentosModal(true)

      setDocumentosDisponibles([])

      setDocumentosSeleccionados([])

      setRowDocumento(row)

      setLoadingDocumentos(true)

      const documentos =
        await obtenerDocumentosDisponibles({
          instruccionId:
            row.esExtranet
              ? row.instruccionIdExtranet!
              : row.id,
          fideicomisoId:
            row.fideicomisoId,
          esExtranet:
            row.esExtranet
        })

      setDocumentosDisponibles(documentos)

      setDocumentosSeleccionados(
        documentos.map((d: any) => d.id)
      )

      setRowDocumento(row)

      setShowDocumentosModal(true)

    } catch (e) {

      toast.error(
        "Error obteniendo documentos"
      )

    } finally {

      setLoadingDocumentos(false)
    }
  }

  const handleDescargarDocumentos =
    async () => {

      if (!rowDocumento) return

      try {
        setDownloadingDocumentos(true)
        const archivo =
          await descargarDocumentos(
            {
              instruccionId:
                rowDocumento.esExtranet
                  ? rowDocumento.instruccionIdExtranet!
                  : rowDocumento.id,
              fideicomisoId:
                rowDocumento.fideicomisoId,
              esExtranet:
                rowDocumento.esExtranet
            },
            documentosSeleccionados
          )

        descargarArchivoExtranet(
          archivo.base64,
          archivo.nombre
        )

        setShowDocumentosModal(false)

      } catch (e) {

        toast.error(
          "Error descargando documentos"
        )
      } finally {

        setDownloadingDocumentos(false)
      }
    }

  return (

    <div className="relative">

      <table className="w-full text-sm">

        <thead className="bg-blue-50 text-gray-700">

          <tr>

            <th className="w-[40px] px-3 py-3 text-center">
              <input
                type="checkbox"
                checked={allVisibleSelected}
                onChange={toggleSelectAll}
              />
            </th>
            <th className="text-left px-3 py-3">Patrimonio</th>
            <th className="text-left px-3 py-3">Instrucción</th>
            <th className="text-left px-3 py-3">Fecha de registro</th>
            <th className="text-left px-3 py-3">Cuenta cargo</th>
            <th className="text-left px-3 py-3">Beneficiario</th>
            <th className="text-left px-3 py-3">Cuenta destino</th>

            {/* MONEDA */}

            <th className="text-left px-3 py-3 relative">

              <div
                className="flex items-center gap-1 cursor-pointer"
                onClick={() => setShowMoneda(!showMoneda)}
              >
                Moneda
                <ChevronDownIcon className="w-4" />
              </div>

              {showMoneda && (

                <div className="absolute z-10 bg-white border rounded-lg shadow-md mt-2 w-[120px]">

                  {monedas.map(m => (
                    <div
                      key={m}
                      onClick={() => {
                        setMonedaFilter(m)
                        setShowMoneda(false)
                      }}
                      className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      {m}
                    </div>
                  ))}

                  <div
                    onClick={() => {
                      setMonedaFilter(null)
                      setShowMoneda(false)
                    }}
                    className="px-3 py-2 text-blue-600 hover:bg-gray-100 cursor-pointer"
                  >
                    Todos
                  </div>

                </div>

              )}

            </th>

            <th className="text-left px-3 py-3">Monto</th>

            {/* ESTADO */}

            <th className="text-left px-3 py-3 relative">

              <div
                className="flex items-center gap-1 cursor-pointer"
                onClick={() => setShowEstado(!showEstado)}
              >
                Estado
                <ChevronDownIcon className="w-4" />
              </div>

              {showEstado && (

                <div className="absolute z-10 bg-white border rounded-lg shadow-md mt-2 w-[150px]">

                  {estados.map(e => (
                    <div
                      key={e}
                      onClick={() => {
                        setEstadoFilter(e)
                        setShowEstado(false)
                      }}
                      className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      {e}
                    </div>
                  ))}

                  <div
                    onClick={() => {
                      setEstadoFilter(null)
                      setShowEstado(false)
                    }}
                    className="px-3 py-2 text-blue-600 hover:bg-gray-100 cursor-pointer"
                  >
                    Todos
                  </div>

                </div>

              )}

            </th>
            <th className="text-left px-3 py-3">
              Proceso
            </th>
            <th className="w-[80px] px-3 py-3 text-center">
              Acciones
            </th>

          </tr>

        </thead>

        <tbody>

          {filteredRows.map(r => {

            const key = getKey(r)

            return (

              <tr key={key} className="border-b hover:bg-blue-50">

                <td className="px-3 py-3 text-center">

                  <input
                    type="checkbox"
                    checked={selected.includes(key)}
                    onChange={() => toggleSelect(key)}
                  />

                </td>
                <td className="px-3 py-3">{r.nombrePatrimonio}</td>
                <td className="px-3 py-3">{r.instruccion}</td>

                <td className="px-3 py-3">{r.fechaRegistro}</td>

                <td className="px-3 py-3">

                  <div className="flex items-center gap-2">

                    <img
                      src={getBankLogo(r.bancoCargo)}
                      className="w-5"
                    />

                    {r.cuentaCargo}

                  </div>

                </td>

                <td className="px-3 py-3">{r.beneficiario}</td>

                <td className="px-3 py-3">

                  <div className="flex items-center gap-2">
                    {r.cuentaDestino}

                  </div>

                </td>

                <td className="px-3 py-3">{r.moneda}</td>

                <td className="px-3 py-3">

                  {r.monto.toLocaleString("es-PE", {
                    minimumFractionDigits: 2
                  })}

                </td>

                <td className="px-3 py-3">

                  <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-lg text-xs">
                    {r.estadoTesoreria}
                  </span>

                </td>
                <td className="px-3 py-3">

                  {r.estadoProcesamiento === "PROCESADO_OK" && (
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-xs">
                      Procesado
                    </span>
                  )}

                  {r.estadoProcesamiento === "PROCESANDO" && (
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-lg text-xs">
                      Procesando
                    </span>
                  )}

                  {r.estadoProcesamiento === "PROCESADO_ERROR" && (
                    <div className="flex flex-col gap-1">

                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-lg text-xs w-fit">
                        Error
                      </span>

                      <span className="text-[11px] text-gray-500">
                        Intento {r.numeroIntento}/3
                      </span>

                    </div>
                  )}

                  {(!r.estadoProcesamiento ||
                    r.estadoProcesamiento === "NO_APLICA") && (
                      <span className="text-gray-400 text-xs">
                        -
                      </span>
                    )}

                </td>
                {/* ACCIONES */}
                <td className="px-3 py-3 text-center">
                  <div className="flex justify-center gap-2">

                    {/* VER DETALLE */}
                    <div className="relative group">
                      <button
                        onClick={async () => {
                          try {
                            if (r.esExtranet) {

                              if (debeAbrirModalDocumentos(r)) {
                                abrirModalDocumentos(r)
                              } else {
                                onVerDetalle(r)
                              }

                              return
                            }

                            if (debeAbrirModalDocumentos(r)) {
                              abrirModalDocumentos(r)
                            } else {
                              onVerDetalle(r)
                            }

                          } catch (e) {
                            toast.error("Error obteniendo documento")
                          }

                        }}
                        className="p-2 hover:bg-[#0E1B4D] hover:text-white rounded"
                      >
                        <EyeIcon className="w-5" />
                      </button>

                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block text-xs bg-gray-800 text-white px-2 py-1 rounded whitespace-nowrap">
                        Ver detalle
                      </span>
                    </div>

                    {/* SUBIR VOUCHER */}
                    {!r.voucherId && r.estadoTesoreria !== "Aprobado" && (
                      <div className="relative group">
                        <button
                          onClick={() => onSubirVoucher(r)}
                          className="p-2 hover:bg-blue-600 hover:text-white rounded"
                        >
                          <UploadIcon className="w-5" />
                        </button>

                        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block text-xs bg-gray-800 text-white px-2 py-1 rounded whitespace-nowrap">
                          Subir voucher
                        </span>
                      </div>
                    )}

                    {/* VER VOUCHER */}
                    {r.voucherId && (
                      <div className="relative group">
                        <button
                          onClick={() => onPreviewVoucher(r)}
                          className="p-2 hover:bg-blue-600 hover:text-white rounded"
                        >
                          <DocumentTextIcon className="w-5" />
                        </button>

                        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block text-xs bg-gray-800 text-white px-2 py-1 rounded whitespace-nowrap">
                          Ver constancia
                        </span>
                      </div>
                    )}

                  </div>
                </td>

              </tr>

            )
          })}

        </tbody>

      </table>

      {showDocumentosModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">

          <div className="bg-white rounded-2xl w-[520px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">

            {/* HEADER */}

            <div className="border-b px-6 py-4">

              <h2 className="text-lg font-semibold text-[#0E1B4D]">
                Seleccionar documentos
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Selecciona los archivos que deseas descargar
              </p>

            </div>

            {/* CONTENT */}

            <div className="p-6">

              {loadingDocumentos ? (

                <div className="flex flex-col items-center justify-center py-10">

                  <div className="w-10 h-10 border-4 border-[#0E1B4D] border-t-transparent rounded-full animate-spin" />

                  <span className="text-sm text-gray-500 mt-4">
                    Cargando documentos...
                  </span>

                </div>

              ) : (

                <div className="flex flex-col gap-3 max-h-[320px] overflow-y-auto pr-1">

                  {documentosDisponibles.map(doc => {

                    const checked =
                      documentosSeleccionados.includes(doc.id)

                    return (

                      <label
                        key={doc.id}
                        className={`
                    flex items-center gap-4
                    border rounded-xl p-4
                    cursor-pointer
                    transition-all duration-200
                    ${checked
                            ? "border-[#0E1B4D] bg-blue-50"
                            : "border-gray-200 bg-white hover:border-gray-300"}
                  `}
                      >

                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {

                            if (e.target.checked) {

                              setDocumentosSeleccionados(prev => [
                                ...prev,
                                doc.id
                              ])

                            } else {

                              setDocumentosSeleccionados(prev =>
                                prev.filter(id => id !== doc.id)
                              )
                            }
                          }}
                          className="w-4 h-4 accent-[#0E1B4D]"
                        />

                        <div className="flex-1 min-w-0">

                          <div className="flex items-center gap-2">

                            <span className="text-sm font-medium text-gray-800 truncate">
                              {doc.nombre}
                            </span>

                          </div>

                          <span className="text-xs text-gray-500 uppercase tracking-wide">
                            {doc.tipo}
                          </span>

                        </div>

                      </label>
                    )
                  })}

                </div>

              )}

            </div>

            {/* FOOTER */}

            <div className="border-t px-6 py-4 flex justify-end gap-3">

              <button
                className="px-5 py-2.5 border border-gray-300 rounded-xl text-sm font-medium hover:bg-gray-100 transition"
                onClick={() =>
                  setShowDocumentosModal(false)
                }
                disabled={downloadingDocumentos}
              >
                Cancelar
              </button>

              <button
                disabled={
                  documentosSeleccionados.length === 0 ||
                  downloadingDocumentos
                }
                onClick={handleDescargarDocumentos}
                className="
            min-w-[130px]
            px-5 py-2.5
            bg-[#0E1B4D]
            text-white
            rounded-xl
            text-sm
            font-medium
            hover:bg-[#162766]
            transition
            disabled:opacity-50
            flex items-center justify-center gap-2
          "
              >

                {downloadingDocumentos ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Descargando...
                  </>
                ) : (
                  <>
                    Descargar
                  </>
                )}

              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  )
}
