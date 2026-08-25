"use client";

import { useEffect, useRef, useState } from "react";
import { TipoRegistro } from "../registrar/types/registro-type";
import { useTesoreriaFilters } from "./hooks/useTesoreriaFilters";
import { useRegistrarTable } from "../registrar/hooks/useRegistrarTable";
import { toast } from "react-toastify";
import { actualizarEstadoTesoreriaInstrucciones, adjuntarVoucher, enviarOtpCorreo, obtenerDetalleInstruccion, obtenerDocumento, obtenerDocumentoExtranet, obtenerUsuario, reprocesarMovimiento, validarOtpCorreo } from "./service/tesoreria.service";
import { TesoreriaSummaryCards } from "./components/TesoreriaSummaryCards";
import { TesoreriaFilters } from "./components/TesoreriaFilters";
import { TesoreriaTable } from "./components/TesoreriaTable";
import { CheckCircleIcon, ExclamationTriangleIcon } from "@heroicons/react/24/solid";
import CuentasModal from "./components/modals/CuentasModal";
import TesoreriaDetalleModal from "./components/modals/TesoreriaDetalleModal";
import PreviewDocumentoModal from "./components/modals/PreviewDocumentoModal";
import { useTesoreriaTable } from "./hooks/useTesoreriaTable";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { UploadBox } from "../registrar/components/UploadBox";
import { RegistrarRow } from "./interfaces/tesoreria.interface";
import { RegistrarWizard } from "../registrar/wizard/RegistrarWizard";
import { TipoOperacionModal } from "../registrar/components/modals/TipoOperacionModal";
import type { TipoOperacion } from "../registrar/components/modals/TipoOperacionModal";

const TesoreriaContainer: React.FC = () => {

    const [tipoRegistro, setTipoRegistro] = useState<TipoRegistro | null>(null)
    const [showWizard, setShowWizard] = useState(false)
    const [showTipoOperacionModal, setShowTipoOperacionModal] = useState(false)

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

    const [showVoucherModal, setShowVoucherModal] = useState(false)
    const [rowVoucher, setRowVoucher] = useState<any>(null)
    const [voucherFile, setVoucherFile] = useState<File | null>(null)
    const [loadingVoucher, setLoadingVoucher] = useState(false)

    const [comentarioAprobacion, setComentarioAprobacion] = useState("")

    const [showTokenModal, setShowTokenModal] = useState(false)
    const [showValidacionToken, setShowValidacionToken] = useState(false)
    const [showProcesandoModal, setShowProcesandoModal] = useState(false)

    const [token, setToken] = useState("")
    const [loadingToken, setLoadingToken] = useState(false)
    const [idPin, setIdPin] = useState<number | null>(null)
    const inputsRef = useRef<Array<HTMLInputElement | null>>([])
    const [accionPendiente, setAccionPendiente] = useState<"APROBAR" | "RECHAZAR" | null>(null)

    const userCode = useAuthStore((state) => state.code)

    const [usuario, setUsuario] = useState<any>(null)

    const resetTokenState = () => {
        setToken("")
        setIdPin(null)
    }

    const cerrarTokenModal = () => {
        if (loadingToken) return
        resetTokenState()
        setShowTokenModal(false)
        setShowValidacionToken(false)
    }

    useEffect(() => {
        if (!userCode) return

        const loadUsuario = async () => {
            try {
                const data = await obtenerUsuario(Number(userCode))
                setUsuario(data)
            } catch (e) {
                toast.error("Error obteniendo usuario")
            }
        }

        loadUsuario()
    }, [userCode])

    const filters = useTesoreriaFilters()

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
    } = useTesoreriaTable()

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
        //fetchData({})
    }

    const validarEstado = (accion: "APROBAR" | "RECHAZAR") => {

        const seleccionadas = allRows.filter(r => selected.includes(getKey(r)))

        const invalidas = seleccionadas.filter(r =>
            accion === "APROBAR"
                ? r.estadoTesoreria === "Aprobado"
                : r.estadoTesoreria === "Rechazado"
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

        const seleccionadas = allRows.filter(r =>
            selected.includes(getKey(r))
        )

        const sinVoucher = seleccionadas.filter(r => !r.voucherId)

        if (sinVoucher.length > 0) {
            toast.warning("Todas las instrucciones deben tener voucher antes de aprobar")
            return
        }

        if (!validarEstado("APROBAR")) return
        setShowConfirmAprobar(true)
    }

    const confirmarAprobar = async () => {
        setShowConfirmAprobar(false)
        setAccionPendiente("APROBAR")
        resetTokenState()
        setShowTokenModal(true)
    }

    const handleEnviarToken = async () => {
        setLoadingToken(true)
        try {
            const pin = await enviarOtpCorreo(usuario)
            setIdPin(pin)

            toast.success("Código enviado al correo")

            setShowTokenModal(false)
            setShowValidacionToken(true)

        } catch (e) {
            toast.error("Error enviando código")
        } finally {
            setLoadingToken(false)
        }
    }

    const handleValidarToken = async () => {

        if (!idPin || !accionPendiente) return

        setLoadingToken(true)

        try {

            const valido = await validarOtpCorreo(
                idPin,
                token,
                usuario.numeroDocumento
            )

            if (!valido) {

                toast.error("Código incorrecto")

                return
            }

            setLoadingToken(false)
            setShowValidacionToken(false)
            setIdPin(null)
            setShowProcesandoModal(true)
            setLoadingAction(true)

            const response: any =
                await actualizarEstadoTesoreriaInstrucciones(
                    buildRequest(
                        accionPendiente,
                        accionPendiente === "RECHAZAR"
                            ? razonRechazo
                            : comentarioAprobacion
                    )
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

                toast.success(
                    accionPendiente === "APROBAR"
                        ? "Aprobado correctamente"
                        : "Rechazado correctamente"
                )

            }

            else if (exitos.length === 0) {

                toast.error(
                    errores[0]?.mensaje ??
                    "Ocurrió un error"
                )

            }

            else {

                toast.warning(
                    `Se procesaron ${exitos.length} instrucciones y ${errores.length} fallaron`
                )
            }

            setSelected([])

            fetchData(buildParams())

            setToken("")

        } catch (e) {

            toast.error(
                "Error de comunicación con el servidor"
            )

        } finally {

            setLoadingToken(false)
            setLoadingAction(false)
            setShowProcesandoModal(false)
        }
    }

    const handleRechazar = () => {
        if (!validarEstado("RECHAZAR")) return
        setShowConfirmRechazar(true)
    }

    const confirmarRechazo = async () => {
        setShowConfirmRechazar(false)
        setAccionPendiente("RECHAZAR")
        resetTokenState()
        setShowTokenModal(true)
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

    const handleNuevoIndividual = () => {
        setTipoRegistro("INSTRUCCION")
        setShowWizard(true)
    }

    const handleSelectTipoOperacion = (tipo: TipoOperacion) => {
        if (tipo === "TERCEROS") {
            setShowTipoOperacionModal(false)
            handleNuevoIndividual()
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

    const handleSubirVoucher = (row: any) => {
        setRowVoucher(row)
        setVoucherFile(null)
        setShowVoucherModal(true)
    }

    const handleGuardarVoucher = async () => {
        if (!rowVoucher || !voucherFile) return

        try {
            setLoadingVoucher(true)

            await adjuntarVoucher(
                rowVoucher.id,
                rowVoucher.fideicomisoId,
                voucherFile
            )

            toast.success("Voucher cargado correctamente")

            setShowVoucherModal(false)
            setVoucherFile(null)

            fetchData(buildParams())

        } catch {
            toast.error("Error al subir voucher")
        } finally {
            setLoadingVoucher(false)
        }
    }

    const handlePreviewVoucher = async (row: any) => {
        try {
            setPreviewOpen(true)
            setLoadingPreview(true)
            setPreviewError(null)

            const doc = await obtenerDocumento(row.voucherId)

            const extension = doc.extension?.toLowerCase()

            if (extension === "zip") {

                const blob = base64ToBlob(doc.base64, "application/zip")

                const link = document.createElement("a")
                link.href = URL.createObjectURL(blob)
                link.download = doc.nombre || "archivo.zip"
                link.click()

                return
            }

            const url = buildPreviewUrl(doc)

            setDocumentActual(doc)
            setDocumentUrl(url)

        } catch {
            setPreviewError("No se pudo cargar el documento")
        } finally {
            setLoadingPreview(false)
        }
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

    const handleChange = (value: string, index: number) => {

        if (value.length > 1 || (value.length === 1 && (value < '0' || value > '9'))) return

        const newTokenArr = token.split("")
        newTokenArr[index] = value
        const newToken = newTokenArr.join("")

        setToken(newToken)

        if (value && index < 3) {
            inputsRef.current[index + 1]?.focus()
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {

        if (e.key === "Backspace") {

            if (token[index]) {
                const newTokenArr = token.split("")
                newTokenArr[index] = ""
                setToken(newTokenArr.join(""))
            } else if (index > 0) {
                inputsRef.current[index - 1]?.focus()

                const newTokenArr = token.split("")
                newTokenArr[index - 1] = ""
                setToken(newTokenArr.join(""))
            }
        }
    }

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault()

        const paste = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4)

        if (!paste) return

        setToken(paste)

        paste.split("").forEach((char, i) => {
            if (inputsRef.current[i]) {
                inputsRef.current[i]!.value = char
            }
        })

        const nextIndex = paste.length >= 4 ? 3 : paste.length
        inputsRef.current[nextIndex]?.focus()
    }

    useEffect(() => {
        if (showValidacionToken) {
            setTimeout(() => {
                inputsRef.current[0]?.focus()
            }, 100)
        }
    }, [showValidacionToken])


    const selectedRows = allRows.filter(r =>
        selected.includes(getKey(r))
    )

    const canShowBulkActions =
        selectedRows.length > 0 &&
        selectedRows.every(r => r.estadoTesoreria === "Registrado")

    if (showWizard && tipoRegistro) {
        return (
            <div className="animate-fadeIn">
                <RegistrarWizard
                    tipo={tipoRegistro}
                    origen="TESORERIA"
                    onFinish={() => {
                        setShowWizard(false)
                        setTipoRegistro(null)
                        fetchData(buildParams())
                    }}
                    onBack={() => {
                        setShowWizard(false)
                        setTipoRegistro(null)
                    }}
                />
            </div>
        )
    }

    return (
        <div className="p-6 space-y-6">

            {/* CARD 1 : SUMMARY + FILTERS */}

            <div className="bg-white border border-gray-200 rounded-xl p-6">

                <TesoreriaSummaryCards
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

                <TesoreriaFilters
                    filters={filters}
                    onBuscar={handleBuscar}
                    onLimpiar={handleLimpiar}
                    showBulkActions={canShowBulkActions}
                    onAprobar={handleAprobar}
                    onRechazar={handleRechazar}
                    onNuevoRegistro={() => setShowTipoOperacionModal(true)}
                    onNuevoMasivo={handleNuevoMasivo}
                />

            </div>


            {/* CARD 2 : TABLE */}

            <div className="bg-white border border-gray-200 rounded-xl p-6">

                <TesoreriaTable
                    rows={rows}
                    selected={selected}
                    toggleSelect={toggleSelect}
                    toggleSelectAll={toggleSelectAll}
                    onVerDetalle={handleVerDetalle}
                    onSubirVoucher={handleSubirVoucher}
                    onPreviewVoucher={handlePreviewVoucher}
                    getKey={getKey}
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
                    onSelect={handleSelectTipoOperacion}
                />
            )}

            <CuentasModal
                show={showCuentasModal}
                monedaModal={monedaModal}
                cuentasFiltradas={cuentasFiltradas}
                formatMonto={(m) => m.toLocaleString("es-PE")}
                onClose={() => setShowCuentasModal(false)}
                codEmp={filters.patrimonioSelected?.value}
                usuario={String(userCode)}

                onRefresh={() => {
                    if (filters.patrimonioSelected) {
                        filters.cargarResumen(
                            filters.patrimonioSelected
                        )
                    }
                }}
            />
            <TesoreriaDetalleModal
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

                        <textarea
                            value={comentarioAprobacion}
                            onChange={(e) => setComentarioAprobacion(e.target.value)}
                            placeholder="Comentario (opcional)"
                            className="w-full border rounded-lg p-3 mb-4"
                        />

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

            {showTokenModal && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

                    <div className="bg-white rounded-2xl w-[420px] p-6">

                        <h3 className="text-lg font-semibold text-center mb-2">
                            {accionPendiente === "RECHAZAR"
                                ? "Token para rechazo"
                                : "Token Digital"}
                        </h3>

                        <p className="text-sm text-center text-gray-500 mb-4">
                            Enviar token al correo: <b>
                                {usuario?.correo
                                    ? usuario.correo.replace(/^(.{3}).+(@.+)$/, "$1******$2")
                                    : "correo"}
                            </b>
                        </p>

                        <div className="flex gap-3">

                            <button
                                onClick={cerrarTokenModal}
                                disabled={loadingToken}
                                className="flex-1 border py-2 rounded-lg"
                            >
                                Cancelar
                            </button>

                            <button
                                onClick={handleEnviarToken}
                                className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
                            >
                                {loadingToken ? "Enviando..." : "Enviar token"}
                            </button>

                        </div>

                    </div>

                </div>
            )}

            {showValidacionToken && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

                    <div className="bg-white rounded-2xl w-[420px] p-6 text-center shadow-xl">

                        <h3 className="text-lg font-semibold mb-2">
                            Validación de Token
                        </h3>

                        <p className="text-sm text-gray-500 mb-4">
                            Ingresa el código de 4 dígitos
                        </p>

                        {/* OTP SIMPLE */}
                        <div className="flex justify-center gap-3 mb-5">
                            {[0, 1, 2, 3].map((i) => (
                                <input
                                    key={i}
                                    ref={(el) => {
                                        inputsRef.current[i] = el
                                    }}
                                    value={token[i] || ""}
                                    onChange={(e) => handleChange(e.target.value, i)}
                                    onKeyDown={(e) => handleKeyDown(e, i)}
                                    onPaste={handlePaste}
                                    maxLength={1}
                                    inputMode="numeric"
                                    className="w-14 h-14 border border-gray-300 rounded-lg text-center text-xl font-semibold
                                            focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                                />
                            ))}
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={cerrarTokenModal}
                                disabled={loadingToken}
                                className="flex-1 border py-2 rounded-lg hover:bg-gray-100 transition"
                            >
                                Cancelar
                            </button>

                            <button
                                onClick={handleValidarToken}
                                disabled={token.length !== 4 || loadingToken}
                                className="flex-1 bg-blue-600 text-white py-2 rounded-lg 
                                            hover:bg-blue-700 disabled:bg-blue-300 transition"
                            >
                                {loadingToken ? "Validando..." : "Validar"}
                            </button>
                        </div>

                    </div>
                </div>
            )}

            {showProcesandoModal && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl w-[420px] p-6 text-center shadow-xl">
                        <div className="w-14 h-14 mx-auto mb-4 border-4 border-[#0E1B4D] border-t-transparent rounded-full animate-spin" />

                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                            {accionPendiente === "RECHAZAR"
                                ? "Procesando rechazo"
                                : "Procesando aprobación"}
                        </h3>

                        <p className="text-sm text-gray-500">
                            Estamos actualizando el estado de las instrucciones seleccionadas.
                        </p>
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

            {/* MODAL SUBIR VOUCHER */}
            {showVoucherModal && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

                    <div className="bg-white rounded-xl w-[450px] p-6">

                        <h3 className="text-lg font-semibold mb-4">
                            Subir voucher
                        </h3>

                        <UploadBox
                            multiple={false}
                            accept=".pdf,.png,.jpg,.jpeg,.zip"
                            files={voucherFile}
                            onChange={(file: any) => setVoucherFile(file)}
                            title="Selecciona el archivo"
                        />

                        <div className="flex gap-3 mt-6">

                            <button
                                onClick={() => setShowVoucherModal(false)}
                                className="flex-1 border py-2 rounded-lg"
                            >
                                Cancelar
                            </button>

                            <button
                                disabled={!voucherFile || loadingVoucher}
                                onClick={handleGuardarVoucher}
                                className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
                            >
                                {loadingVoucher ? "Subiendo..." : "Subir"}
                            </button>

                        </div>

                    </div>

                </div>
            )}

            {/*MODAL PREVIEW (REUTILIZADO) */}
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
                    if (!documentActual || !documentUrl) return

                    const link = document.createElement("a")
                    link.href = documentUrl
                    link.download = documentActual.nombre || "voucher"
                    link.click()
                }}
                onRetry={() => {
                    if (documentActual) {
                        const url = buildPreviewUrl(documentActual)
                        setDocumentUrl(url)
                    }
                }}
            />
        </div>
    );
};

export default TesoreriaContainer;
