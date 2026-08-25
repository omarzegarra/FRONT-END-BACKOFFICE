// RegistrarContainer.tsx
"use client"

import { RegistrarSummaryCards } from "./components/RegistrarSummaryCards"
import { RegistrarFilters } from "./components/RegistrarFilters"
import { RegistrarTable } from "./components/RegistrarTable"
import { useRegistrarTable } from "./hooks/useRegistrarTable"
import { RegistroNuevoModal } from "./components/modals/RegistroNuevoModal"
import { useState } from "react"
import { RegistrarWizard } from "./wizard/RegistrarWizard"
import { useRegistrarFilters } from "./hooks/useRegistrarFilters"
import CuentasModal from "./components/modals/CuentasModal"
import { TipoRegistro } from "./types/registro-type"
import RegistrarDetalleModal from "./components/modals/RegistrarDetalleModal"
import { actualizarEstadoInstrucciones, obtenerDetalleInstruccion, obtenerDocumento, obtenerDocumentoExtranet, reprocesarMovimiento } from "./service/registrar.service"
import { toast } from "react-toastify"
import { CheckCircleIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline"
import PreviewDocumentoModal from "./components/modals/PreviewDocumentoModal"
import { RegistrarRow } from "./interfaces/registrar.interface"
import { MovimientosCxcContainer } from "../comisiones/ui/MovimientosCxcContainer"
import { TipoOperacionModal } from "./components/modals/TipoOperacionModal"
import type { TipoOperacion } from "./components/modals/TipoOperacionModal"

const RegistrarContainer: React.FC = () => {

  const [showModal, setShowModal] = useState(false)
  const [showTipoOperacionModal, setShowTipoOperacionModal] = useState(false)
  const [tipoRegistro, setTipoRegistro] = useState<TipoRegistro | null>(null)
  const [showWizard, setShowWizard] = useState(false)
  const [showComisiones, setShowComisiones] = useState(false)

  const [showCuentasModal, setShowCuentasModal] = useState(false)
  const [monedaModal, setMonedaModal] = useState<'Soles' | 'Dólares' | null>(null)

  const [showDetalle, setShowDetalle] = useState(false)
  const [detalle, setDetalle] = useState<any>(null)
  const [loadingDetalle, setLoadingDetalle] = useState(false)
  const [tipoDetalle, setTipoDetalle] = useState<TipoRegistro | null>(null)

  const [showConfirmAprobar, setShowConfirmAprobar] = useState(false)
  const [showConfirmRechazar, setShowConfirmRechazar] = useState(false)
  const [loadingAction, setLoadingAction] = useState(false)
  const [razonRechazo, setRazonRechazo] = useState("")

  const [previewOpen, setPreviewOpen] = useState(false)
  const [documentUrl, setDocumentUrl] = useState<string | null>(null)
  const [loadingPreview, setLoadingPreview] = useState(false)
  const [previewError, setPreviewError] = useState<string | null>(null)
  const [documentActual, setDocumentActual] = useState<any>(null)
  const [documentoIdActual, setDocumentoIdActual] = useState<number | null>(null)


  const filters = useRegistrarFilters()

  const {
    resumen
  } = filters


  const cuentasResumen = resumen?.cuentasBancarias || []

  const cuentasFiltradas = cuentasResumen.filter(c =>
    monedaModal === 'Soles'
      ? c.moneda === 'Soles'
      : c.moneda === 'Dólares'
  )

  const cantidadSoles = cuentasResumen.filter(c => c.moneda === 'Soles').length
  const cantidadDolares = cuentasResumen.filter(c => c.moneda === 'Dólares').length

  const saldoProvisionadoSoles = filters.saldoProvisionado?.saldoProvisionadoSoles || 0
  const saldoProvisionadoDolares = filters.saldoProvisionado?.saldoProvisionadoDolares || 0
  const saldoContableSoles =
    resumen?.totalSolesDisponibles || 0

  const saldoContableDolares =
    resumen?.totalDolaresDisponibles || 0

  const saldoDisponibleSoles =
    (resumen?.totalSolesDisponibles || 0) - saldoProvisionadoSoles

  const saldoDisponibleDolares =
    (resumen?.totalDolaresDisponibles || 0) - saldoProvisionadoDolares

  const {
    rows,
    allRows,
    selected,
    setSelected,
    toggleSelect,
    toggleSelectAll,
    totalSoles,
    totalDolares,
    page,
    setPage,
    rowsPerPage,
    setRowsPerPage,
    totalRows,
    totalPages,
    fetchData,
    getKey
  } = useRegistrarTable()

  const buildParams = () => ({
    fideicomisoId: filters.patrimonioSelected?.fideicomisoId,
    nroCuenta: filters.cuentaSelected?.numero,
    fechaInicio: filters.fechaInicio,
    fechaFin: filters.fechaFin
  })

  const handleBuscar = () => {
    fetchData(buildParams())
  }

  const handleLimpiar = () => {
    filters.limpiar()
    fetchData({})
  }

  const validarEstado = (accion: "APROBAR" | "RECHAZAR") => {

    const seleccionadas = allRows.filter(r => selected.includes(getKey(r)))

    const invalidas = seleccionadas.filter(r =>
      accion === "APROBAR"
        ? r.estado === "Aprobado"
        : r.estado === "Rechazado"
    )

    if (invalidas.length > 0) {
      toast.warning("Algunas Instrucciones ya tienen el estado seleccionado")
      return false
    }

    return true
  }

  const buildRequest = (accion: string, motivo?: string) => ({
    accion,
    motivo: motivo,
    instrucciones: allRows
      .filter(r => selected.includes(getKey(r)))
      .map(r => ({
        instruccionId: r.id,
        fideicomisoId: r.fideicomisoId
      }))
  })

  const handleAprobar = () => {
    if (!validarEstado("APROBAR")) return
    setShowConfirmAprobar(true)
  }

  const confirmarAprobar = async () => {
    try {
      setLoadingAction(true)

      const response: any = await actualizarEstadoInstrucciones(
        buildRequest("APROBAR")
      )

      const resultados = response?.data ?? []

      const errores =
        resultados.filter(
          (r: any) => r.estado === "ERROR"
        )

      const exitos =
        resultados.filter(
          (r: any) => r.estado === "OK"
        )

      if (errores.length === 0) {

        toast.success("Se actualizó correctamente")

      } else if (exitos.length === 0) {

        toast.error(
          errores[0]?.mensaje ??
          "Ocurrió un error"
        )

      } else {

        toast.warning(
          `Se procesaron ${exitos.length} instrucciones y ${errores.length} fallaron`
        )
      }

      setShowConfirmAprobar(false)
      setSelected([])
      fetchData(buildParams())

    } catch (e) {
      toast.error("Error al aprobar")
    } finally {
      setLoadingAction(false)
    }
  }

  const handleRechazar = () => {
    if (!validarEstado("RECHAZAR")) return
    setShowConfirmRechazar(true)
  }

  const confirmarRechazo = async () => {
    try {
      setLoadingAction(true)

      const response: any = await actualizarEstadoInstrucciones(
        buildRequest("RECHAZAR", razonRechazo)
      )

      const resultados = response?.data ?? []

      const errores =
        resultados.filter(
          (r: any) => r.estado === "ERROR"
        )

      const exitos =
        resultados.filter(
          (r: any) => r.estado === "OK"
        )

      if (errores.length === 0) {

        toast.success("Se actualizó correctamente")

      } else if (exitos.length === 0) {

        toast.error(
          errores[0]?.mensaje ??
          "Ocurrió un error"
        )

      } else {

        toast.warning(
          `Se procesaron ${exitos.length} instrucciones y ${errores.length} fallaron`
        )
      }

      setShowConfirmRechazar(false)
      setRazonRechazo("")
      setSelected([])
      fetchData(buildParams())

    } catch (e) {
      toast.error("Error al rechazar")
    } finally {
      setLoadingAction(false)
    }
  }


  const handleVerDetalle = async (row: any) => {
    try {
      setShowDetalle(true)
      setLoadingDetalle(true)

      const detalleResp = await obtenerDetalleInstruccion({
        instruccionId: row.id,
        fideicomisoId: row.fideicomisoId
      })

      setTipoDetalle(detalleResp.tipoInstruccion)

      if (row.esExtranet) {

        const doc = await obtenerDocumentoExtranet({
          instruccionId: row.instruccionIdExtranet!,
          fideicomisoId: row.fideicomisoId,
          esMasivo: row.esMasivo
        })

        setDetalle({
          ...row,
          documentoBase64: doc.base64,
          documentoNombre: doc.nombre,
          esExtranet: true,
          originador: detalleResp.originador,
          beneficiarioExtranetList: detalleResp.beneficiarioExtranetList,
          tipoOperacion: detalleResp.tipoOperacion ?? row.tipoOperacion,
          tipoCambio: detalleResp.tipoCambio ?? row.tipoCambio,
          montoDestino: detalleResp.montoDestino ?? row.montoDestino,
          referencia: detalleResp.referencia ?? row.referencia,
          exteriorBancoGrupo: detalleResp.exteriorBancoGrupo,
          exteriorCodigoGasto: detalleResp.exteriorCodigoGasto,
          exteriorNumeroOrden: detalleResp.exteriorNumeroOrden,
          exteriorInstrucciones: detalleResp.exteriorInstrucciones,
          exteriorBancoCodigoTipo: detalleResp.exteriorBancoCodigoTipo,
          exteriorBancoCodigo: detalleResp.exteriorBancoCodigo,
          exteriorBancoNombre: detalleResp.exteriorBancoNombre,
          exteriorBancoDireccion: detalleResp.exteriorBancoDireccion,
          exteriorBancoPais: detalleResp.exteriorBancoPais,
          exteriorBancoCiudad: detalleResp.exteriorBancoCiudad,
          exteriorBancoEstado: detalleResp.exteriorBancoEstado,
          exteriorUsaIntermediario: detalleResp.exteriorUsaIntermediario,
          exteriorIntermediarioCodigoTipo: detalleResp.exteriorIntermediarioCodigoTipo,
          exteriorIntermediarioCodigo: detalleResp.exteriorIntermediarioCodigo,
          exteriorIntermediarioBancoNombre: detalleResp.exteriorIntermediarioBancoNombre,
          exteriorIntermediarioDireccion: detalleResp.exteriorIntermediarioDireccion,
          exteriorIntermediarioPais: detalleResp.exteriorIntermediarioPais,
          exteriorIntermediarioCiudad: detalleResp.exteriorIntermediarioCiudad,
          exteriorIntermediarioEstado: detalleResp.exteriorIntermediarioEstado,
          exteriorIntermediarioCuenta: detalleResp.exteriorIntermediarioCuenta,
          fechaEmisionCheque: detalleResp.fechaEmisionCheque ?? row.fechaEmisionCheque,
          fechaCobroCheque: detalleResp.fechaCobroCheque ?? row.fechaCobroCheque
        })

        return
      }


      setDetalle({
        ...row,
        originador: detalleResp.originador,
        beneficiarioExtranetList: detalleResp.beneficiarioExtranetList,
        tipoOperacion: detalleResp.tipoOperacion ?? row.tipoOperacion,
        tipoCambio: detalleResp.tipoCambio ?? row.tipoCambio,
        montoDestino: detalleResp.montoDestino ?? row.montoDestino,
        referencia: detalleResp.referencia ?? row.referencia,
        exteriorBancoGrupo: detalleResp.exteriorBancoGrupo,
        exteriorCodigoGasto: detalleResp.exteriorCodigoGasto,
        exteriorNumeroOrden: detalleResp.exteriorNumeroOrden,
        exteriorInstrucciones: detalleResp.exteriorInstrucciones,
        exteriorBancoCodigoTipo: detalleResp.exteriorBancoCodigoTipo,
        exteriorBancoCodigo: detalleResp.exteriorBancoCodigo,
        exteriorBancoNombre: detalleResp.exteriorBancoNombre,
        exteriorBancoDireccion: detalleResp.exteriorBancoDireccion,
        exteriorBancoPais: detalleResp.exteriorBancoPais,
        exteriorBancoCiudad: detalleResp.exteriorBancoCiudad,
        exteriorBancoEstado: detalleResp.exteriorBancoEstado,
        exteriorUsaIntermediario: detalleResp.exteriorUsaIntermediario,
        exteriorIntermediarioCodigoTipo: detalleResp.exteriorIntermediarioCodigoTipo,
        exteriorIntermediarioCodigo: detalleResp.exteriorIntermediarioCodigo,
        exteriorIntermediarioBancoNombre: detalleResp.exteriorIntermediarioBancoNombre,
        exteriorIntermediarioDireccion: detalleResp.exteriorIntermediarioDireccion,
        exteriorIntermediarioPais: detalleResp.exteriorIntermediarioPais,
        exteriorIntermediarioCiudad: detalleResp.exteriorIntermediarioCiudad,
        exteriorIntermediarioEstado: detalleResp.exteriorIntermediarioEstado,
        exteriorIntermediarioCuenta: detalleResp.exteriorIntermediarioCuenta,
        fechaEmisionCheque: detalleResp.fechaEmisionCheque ?? row.fechaEmisionCheque,
        fechaCobroCheque: detalleResp.fechaCobroCheque ?? row.fechaCobroCheque
      })


    } finally {
      setLoadingDetalle(false)
    }
  }
  const handleNuevoMasivo = () => {
    setTipoRegistro("MASIVO")
    setShowWizard(true)
  }

  const handleSelectTipoOperacion = (tipo: TipoOperacion) => {
    if (tipo === "TERCEROS") {
      setShowTipoOperacionModal(false)
      setTipoRegistro("INSTRUCCION")
      setShowWizard(true)
      return
    }

    if (tipo === "EXTERIOR") {
      setShowTipoOperacionModal(false)
      setTipoRegistro("EXTERIOR")
      setShowWizard(true)
      return
    }

    if (tipo === "ENTRE_CUENTAS") {
      setShowTipoOperacionModal(false)
      setTipoRegistro("ENTRE_CUENTAS")
      setShowWizard(true)
      return
    }

    if (tipo === "EMISION_CHEQUE") {
      setShowTipoOperacionModal(false)
      setTipoRegistro("EMISION_CHEQUE")
      setShowWizard(true)
      return
    }

    toast.info("Flujo no disponible")
  }

  if (showComisiones) {
    return (
      <div className="p-6 animate-fadeIn">
        <MovimientosCxcContainer onBack={() => setShowComisiones(false)} />
      </div>
    )
  }

  if (showWizard && tipoRegistro) {
    return <div className="animate-fadeIn">
      <RegistrarWizard
        tipo={tipoRegistro}
        onFinish={() => {
          setShowWizard(false)
          setTipoRegistro(null)
        }}
        onBack={() => {
          setShowWizard(false)
          setTipoRegistro(null)
        }}
      />
    </div>
  }

  const base64ToBlob = (base64: string, type: string) => {
    const byteCharacters = atob(base64)
    const byteNumbers = new Array(byteCharacters.length)

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i)
    }

    return new Blob([new Uint8Array(byteNumbers)], { type })
  }

  const buildPreviewUrl = (doc: any) => {

    const byteCharacters = atob(doc.base64)
    const byteNumbers = new Array(byteCharacters.length)

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i)
    }

    const blob = new Blob([new Uint8Array(byteNumbers)], {
      type: doc.tipoContenido
    })

    return URL.createObjectURL(blob)
  }

  const handlePreviewDocumento = async (documentoId?: number | null,
    base64?: string,
    nombre?: string) => {

    try {
      setPreviewOpen(true)
      setLoadingPreview(true)
      setPreviewError(null)
      if (base64) {
        const blob = base64ToBlob(base64, "application/pdf")
        const url = URL.createObjectURL(blob)
        setDocumentUrl(url)
        return
      }

      if (!documentoId) {
        toast.error("No hay documento")
        return
      }

      setDocumentoIdActual(documentoId)

      const doc = await obtenerDocumento(documentoId)

      if (!doc.base64) {
        throw new Error("Documento vacío")
      }

      const url = buildPreviewUrl(doc)

      setDocumentActual(doc)
      setDocumentUrl(url)

    } catch (e: any) {
      setPreviewError("No se pudo cargar el documento")
    } finally {
      setLoadingPreview(false)
    }
  }

  const selectedRows = allRows.filter(r =>
    selected.includes(getKey(r))
  )

  const canShowBulkActions =
    selectedRows.length > 0 &&
    selectedRows.every(r => r.estado === "Registrado")

  const handleReprocesar = async (row: RegistrarRow) => {

    try {

      await reprocesarMovimiento({
        instruccionId: row.id,
        fideicomisoId: row.fideicomisoId
      })

      toast.success("Reproceso iniciado correctamente")

      fetchData(buildParams())

    } catch (e) {
      toast.error("No se pudo iniciar el reproceso")
    }
  }

  return (

    <div className="p-6 space-y-6">

      {/* CARD 1 : SUMMARY + FILTERS */}

      <div className="bg-white border border-gray-200 rounded-xl p-6">

        <RegistrarSummaryCards
          totalSoles={saldoDisponibleSoles}
          totalDolares={saldoDisponibleDolares}
          saldoContableSoles={saldoContableSoles}
          saldoContableDolares={saldoContableDolares}
          provisionadoSoles={saldoProvisionadoSoles}
          provisionadoDolares={saldoProvisionadoDolares}
          onVerMas={(moneda) => {
            setMonedaModal(moneda)
            setShowCuentasModal(true)
          }}
          cantidadSoles={cantidadSoles}
          cantidadDolares={cantidadDolares}
        />

        <RegistrarFilters
          filters={filters}
          onBuscar={handleBuscar}
          onLimpiar={handleLimpiar}
          showBulkActions={canShowBulkActions}
          onAprobar={handleAprobar}
          onRechazar={handleRechazar}
          onNuevoRegistro={() => setShowModal(true)}
          onNuevoMasivo={handleNuevoMasivo}
        />

      </div>


      {/* CARD 2 : TABLE */}

      <div className="bg-white border border-gray-200 rounded-xl p-6">

        <RegistrarTable
          rows={rows}
          selected={selected}
          toggleSelect={toggleSelect}
          toggleSelectAll={toggleSelectAll}
          onVerDetalle={handleVerDetalle}
          getKey={getKey}
          onReprocesar={handleReprocesar}
        />

        {/* PAGINADOR */}

        <div className="flex justify-between items-center mt-4">

          <div className="flex items-center gap-2 text-sm">

            Mostrar

            <select
              className="border rounded px-2 py-1"
              value={rowsPerPage}
              onChange={(e) => setRowsPerPage(Number(e.target.value))}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>

            de {totalRows} entradas

          </div>


          <div className="flex gap-2">

            <button
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className="border rounded px-3 py-1 disabled:opacity-40"
            >
              ‹
            </button>

            <button
              disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
              className="border rounded px-3 py-1 disabled:opacity-40"
            >
              ›
            </button>

          </div>

        </div>

      </div>
      {showTipoOperacionModal && (
        <TipoOperacionModal
          onClose={() => setShowTipoOperacionModal(false)}
          onBack={() => {
            setShowTipoOperacionModal(false)
            setShowModal(true)
          }}
          onSelect={handleSelectTipoOperacion}
        />
      )}

      {showModal && (
        <RegistroNuevoModal
          onClose={() => setShowModal(false)}
          onSelect={(tipo) => {
            if (tipo === "INSTRUCCION") {
              setShowModal(false)
              setShowTipoOperacionModal(true)
              return
            }

            if (tipo === "COMISION") {
              setShowModal(false)
              setShowComisiones(true)
              return
            }

            setTipoRegistro(tipo)
            setShowModal(false)
            setShowWizard(true)
          }}
        />
      )}

      <CuentasModal
        show={showCuentasModal}
        monedaModal={monedaModal}
        cuentasFiltradas={cuentasFiltradas}
        formatMonto={(m) => m.toLocaleString("es-PE")}
        onClose={() => setShowCuentasModal(false)}
      />
      <RegistrarDetalleModal
        show={showDetalle}
        detalle={detalle}
        loading={loadingDetalle}
        tipo={tipoDetalle || "INSTRUCCION"}
        onClose={() => {
          setShowDetalle(false)
          setDetalle(null)
        }}
        onPreview={handlePreviewDocumento}
        formatMonto={(m) => m.toLocaleString("es-PE")}
      />

      {/* MODAL APROBAR */}
      {showConfirmAprobar && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white rounded-2xl w-[420px] p-6 shadow-xl">

            <div className="flex flex-col items-center text-center mb-4">

              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <CheckCircleIcon className="w-7 h-7 text-blue-600" />
              </div>

              <h3 className="text-lg font-semibold text-gray-800">
                Aprobar
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                ¿Deseas aprobar {selected.length} instrucción(es)?
              </p>

            </div>

            <div className="flex gap-3">

              <button
                onClick={() => setShowConfirmAprobar(false)}
                className="flex-1 border border-gray-300 py-2 rounded-lg"
              >
                Cancelar
              </button>

              <button
                onClick={confirmarAprobar}
                disabled={loadingAction}
                className="flex-1 bg-[#0E1B4D] text-white py-2 rounded-lg"
              >
                {loadingAction ? "Procesando..." : "Aprobar"}
              </button>

            </div>

          </div>
        </div>
      )}

      {/* MODAL RECHAZAR */}
      {showConfirmRechazar && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">

          <div className="bg-white rounded-2xl w-[460px] p-6 shadow-xl">

            <div className="flex flex-col items-center text-center mb-4">

              <div className="w-14 h-14 rounded-full border border-red-300 flex items-center justify-center mb-3">
                <ExclamationTriangleIcon className="w-7 h-7 text-red-600" />
              </div>

              <h3 className="text-lg font-semibold text-gray-800">
                Rechazar
              </h3>

              <p className="text-sm text-gray-500">
                Ingresa el motivo del rechazo
              </p>

            </div>

            <textarea
              value={razonRechazo}
              onChange={(e) => setRazonRechazo(e.target.value)}
              className="w-full border rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Motivo de rechazo"
            />

            <div className="flex gap-3">

              <button
                onClick={() => setShowConfirmRechazar(false)}
                className="flex-1 border border-gray-300 py-2 rounded-lg"
              >
                Cancelar
              </button>

              <button
                disabled={!razonRechazo.trim() || loadingAction}
                onClick={confirmarRechazo}
                className="flex-1 bg-red-600 text-white py-2 rounded-lg"
              >
                {loadingAction ? "Procesando..." : "Rechazar"}
              </button>

            </div>

          </div>
        </div>
      )}

      <PreviewDocumentoModal
        show={previewOpen}
        documentUrl={documentUrl}
        loading={loadingPreview}
        error={previewError}
        onClose={() => {
          setPreviewOpen(false)
          setDocumentUrl(null)
          setPreviewError(null)
        }}
        onDownload={() => {
          if (!documentActual) return

          const link = document.createElement("a")
          link.href = documentUrl || ""
          link.download = documentActual.nombre || "documento"
          link.click()
        }}
        onRetry={() => {
          if (documentActual) {
            handlePreviewDocumento(documentActual)
          }
        }}
      />
    </div>
  )
}

export default RegistrarContainer
