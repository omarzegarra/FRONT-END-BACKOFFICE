"use client";

import { useState } from "react";
import MovimientosFilterCard from "./components/MovimientosFilter";
import { AgregarMovimientoModal } from "./components/modals/AgregarMovimientoModal";
import { MovimientosTable } from "./components/MovimientosTable";
import { useCuentasFilter } from "./hooks/useMovimientosFilter";
import { FetchParams, useMovimientoTable } from "./hooks/useMovimientoTable";
import { toast } from "react-toastify";
import { actualizarConceptoMovimiento, cargaMasivaMovimientos, convertirDebitoCredito, crearMovimiento, descargarExcel, eliminarMovimiento } from "./service/movimientos.service";
import TrashIcon from "@global/icons/modules/TrashIcon";
import { UploadBox } from "./components/modals/UploadBox";
import { TesoreriaSummaryCards } from "./components/TesoreriaSummaryCards";
import { useTesoreriaFilters } from "../../extranet/tesoreria/hooks/useTesoreriaFilters";
import CuentasModal from "./components/modals/CuentasModal";
import { Movimiento } from "./interfaces/movimiento";
import { useAuthStore } from "@global/store/auth/useAuthStore";

const MovimientosContainer: React.FC = () => {

    const idUser = Number(useAuthStore((state) => state.code));
    const filterHook = useCuentasFilter();
    const tableHook = useMovimientoTable();
    const [openModal, setOpenModal] = useState(false);
    const [showConfirmDelete, setShowConfirmDelete] = useState(false);
    const [movimientoSeleccionado, setMovimientoSeleccionado] = useState<any>(null);
    const [loadingDelete, setLoadingDelete] = useState(false);
    const [showCargaMasivaModal, setShowCargaMasivaModal] = useState(false);
    const [archivoMasivo, setArchivoMasivo] = useState<File | null>(null);
    const [loadingMasivo, setLoadingMasivo] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [movimientoEditar, setMovimientoEditar] = useState<any>(null);
    const [conceptoEdit, setConceptoEdit] = useState("");
    const [loadingEdit, setLoadingEdit] = useState(false);
    const [showCuentasModal, setShowCuentasModal] = useState(false)
    const [monedaModal, setMonedaModal] = useState<'Soles' | 'Dólares' | null>(null)
    const [loadingConvertir, setLoadingConvertir] = useState<number | null>(null);

    const getParams = (): FetchParams | null => {

        const p = filterHook.patrimonioOptions.find(
            x => x.value === filterHook.filters.patrimonio
        );

        if (!p || !filterHook.filters.cuenta) return null;

        return {
            esquema: p.libreria,
            codEmp: Number(p.codemp),
            nroCuenta: filterHook.filters.cuenta,
            nombreDocumento: filterHook.filters.nombreDocumento,
            fechaInicio: filterHook.filters.fechaInicio,
            fechaFin: filterHook.filters.fechaFin
        };
    };

    const getPatrimonioData = () => {
        const p = filterHook.patrimonioOptions.find(
            x => x.value === filterHook.filters.patrimonio
        );

        return p || null;
    };

    const handleBuscar = () => {
        const params = getParams();
        if (!params) return;

        tableHook.fetchData(params);
    };
    const patrimonioSeleccionado = filterHook.patrimonioOptions.find(
        p => p.value === filterHook.filters.patrimonio
    );

    const handleGuardarMovimiento = async (data: any) => {

        try {
            const p = getPatrimonioData();

            if (!p) {
                toast.warning("Seleccione patrimonio y cuenta");
                return;
            }

            const cuentaObj = filterHook.cuentasOptions.find(
                c => c.value === data.cuenta
            );

            if (!cuentaObj) {
                toast.error("Cuenta inválida");
                return;
            }

            const request = buildMovimientoRequest(data, p, cuentaObj);

            await crearMovimiento(request);

            toast.success("Movimiento creado");

            setOpenModal(false);

            const params = getParams();
            if (params) {
                tableHook.fetchData(params);
            }

        } catch (e) {
            toast.error("Error al guardar movimiento");
        }
    };

    const buildMovimientoRequest = (
        data: any,
        patrimonio: any,
        cuenta: any
    ) => {

        return {
            codEmp: Number(patrimonio.codemp),
            codigoCuenta: cuenta.codigoCuenta,
            moneda: cuenta.moneda === "Soles" ? 1 : 2,
            concepto: data.concepto,
            nroReferencia: data.nroReferencia,
            fechaMovimiento: data.fecha,
            tipo: data.tipo,
            monto: Number(data.monto),
            usuarioCreado: String(idUser)
        };
    };

    const handleEliminarMovimiento = (row: any) => {

        if (row.origen !== "MANUAL") {
            toast.warning("Solo se pueden eliminar movimientos manuales");
            return;
        }

        setMovimientoSeleccionado(row);
        setShowConfirmDelete(true);
    };

    const confirmarEliminar = async () => {

        if (!movimientoSeleccionado) return;

        try {
            setLoadingDelete(true);

            await eliminarMovimiento(movimientoSeleccionado.idMovimiento);

            toast.success("Movimiento eliminado");

            setShowConfirmDelete(false);
            setMovimientoSeleccionado(null);

            const params = getParams();
            if (params) {
                tableHook.fetchData(params);
            }

        } catch (e) {
            toast.error("Error al eliminar movimiento");
        } finally {
            setLoadingDelete(false);
        }
    };

    const handleDescargarExcel = async () => {

        const p = getPatrimonioData();

        if (!p) {
            toast.warning("Seleccione patrimonio");
            return;
        }

        if (!filterHook.filters.fechaInicio || !filterHook.filters.fechaFin) {
            toast.warning("Seleccione rango de fechas");
            return;
        }

        try {

            const response = await descargarExcel(
                p.libreria,
                Number(p.codemp),
                filterHook.filters.fechaInicio,
                filterHook.filters.fechaFin
            );

            const blob = new Blob([response]);

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `movimientos_${p.codemp}.xlsx`;
            link.click();

            window.URL.revokeObjectURL(url);

        } catch (e) {
            toast.error("Error al descargar Excel");
        }
    };

    const handleCargaMasiva = async () => {

        if (!archivoMasivo) return;

        const p = getPatrimonioData();

        if (!p) {
            toast.warning("Seleccione patrimonio");
            return;
        }

        try {
            setLoadingMasivo(true);

            const formData = new FormData();
            formData.append("file", archivoMasivo);
            formData.append("codEmp", p.codemp);
            formData.append("esquema", String(p.libreria));
            formData.append("usuarioCreado", String(idUser));

            await cargaMasivaMovimientos(formData);

            toast.success("Carga masiva procesada");

            setShowCargaMasivaModal(false);
            setArchivoMasivo(null);

            const params = getParams();
            if (params) {
                tableHook.fetchData(params);
            }

        } catch (e) {
            toast.error("Error en carga masiva");
        } finally {
            setLoadingMasivo(false);
        }
    };

    const handleEditar = (row: any) => {
        setMovimientoEditar(row);
        setConceptoEdit(row.concepto);
        setShowEditModal(true);
    };

    const handleGuardarConcepto = async () => {

        if (!movimientoEditar) return;

        try {
            setLoadingEdit(true);

            await actualizarConceptoMovimiento(
                movimientoEditar.idMovimiento,
                conceptoEdit
            );

            toast.success("Concepto actualizado");

            setShowEditModal(false);
            setMovimientoEditar(null);

            const params = getParams();
            if (params) {
                tableHook.fetchData(params);
            }

        } catch (e) {
            toast.error("Error al actualizar");
        } finally {
            setLoadingEdit(false);
        }
    };

    const handleConvertir = async (
        row: Movimiento
    ) => {

        try {
            setLoadingConvertir(
                row.idMovimiento
            );
            await convertirDebitoCredito(
                row.idMovimiento
            );

            toast.success(
                row.montoDebito > 0
                    ? "Movimiento convertido a crédito"
                    : "Movimiento convertido a débito"
            );

            const params = getParams();

            if (params) {
                tableHook.fetchData(params);
            }

        } catch (e) {

            toast.error(
                "Error al convertir movimiento"
            );
        } finally {

            setLoadingConvertir(null);
        }
    };

    const {
        resumen,
        saldoProvisionado
    } = filterHook


    const cuentasResumen = resumen?.cuentasBancarias || []

    const cuentasFiltradas = cuentasResumen.filter(c =>
        monedaModal === 'Soles'
            ? c.moneda === 'Soles'
            : c.moneda === 'Dólares'
    )

    const cantidadSoles = cuentasResumen.filter(c => c.moneda === 'Soles').length
    const cantidadDolares = cuentasResumen.filter(c => c.moneda === 'Dólares').length

    const saldoProvisionadoSoles = filterHook.saldoProvisionado?.saldoProvisionadoSoles || 0
    const saldoProvisionadoDolares = filterHook.saldoProvisionado?.saldoProvisionadoDolares || 0
    const saldoContableSoles =
        resumen?.totalSolesDisponibles || 0

    const saldoContableDolares =
        resumen?.totalDolaresDisponibles || 0
    const saldoDisponibleSoles =
        (resumen?.totalSolesDisponibles || 0) - saldoProvisionadoSoles

    const saldoDisponibleDolares =
        (resumen?.totalDolaresDisponibles || 0) - saldoProvisionadoDolares

    return (
        <div className="p-6 space-y-6">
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
            <MovimientosFilterCard
                filters={filterHook.filters}
                patrimonio={filterHook.filters.patrimonio}
                cuenta={filterHook.filters.cuenta}
                patrimonioOptions={filterHook.patrimonioOptions}
                cuentasOptions={filterHook.cuentasOptions}
                loadingPatrimonios={filterHook.loadingPatrimonios}
                loadingCuentas={filterHook.loadingCuentas}
                onChange={filterHook.handleChange}
                onBuscar={handleBuscar}
                onLimpiar={filterHook.handleLimpiar}
            />

            <div className="flex justify-end gap-3">

                {/* DESCARGAR */}
                <button
                    onClick={handleDescargarExcel}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-sm"
                >
                    ⬇ Descargar movimientos
                </button>

                <button
                    onClick={() => {
                        if (!patrimonioSeleccionado) {
                            toast.warning("Seleccione un patrimonio primero");
                            return;
                        }
                        setOpenModal(true);
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-sm"
                >
                    + Agregar movimiento
                </button>
            </div>

            <MovimientosTable
                rows={tableHook.rows}
                page={tableHook.page}
                totalPages={tableHook.totalPages}
                totalElements={tableHook.totalElements}
                size={tableHook.size}

                onNext={() => {
                    const params = getParams();
                    if (params) tableHook.nextPage(params);
                }}

                onPrev={() => {
                    const params = getParams();
                    if (params) tableHook.prevPage(params);
                }}

                onChangeSize={(s) => {
                    const params = getParams();
                    if (params) tableHook.changeSize(params, s);
                }}

                onEliminar={handleEliminarMovimiento}
                onEditar={handleEditar}
                onConvertir={handleConvertir}
                loadingConvertir={loadingConvertir}
            />
            <CuentasModal
                show={showCuentasModal}
                monedaModal={monedaModal}
                cuentasFiltradas={cuentasFiltradas}
                formatMonto={(m) => m.toLocaleString("es-PE")}
                onClose={() => setShowCuentasModal(false)}
            />
            <AgregarMovimientoModal
                open={openModal}
                onClose={() => setOpenModal(false)}
                patrimonio={patrimonioSeleccionado}
                cuentas={filterHook.cuentasOptions}
                onGuardar={handleGuardarMovimiento}
            />
            {showConfirmDelete && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

                    <div className="bg-white rounded-2xl w-[420px] p-6 shadow-xl">

                        <div className="flex flex-col items-center text-center mb-4">

                            <div className="w-14 h-14 rounded-full border-2 border-red-300 flex items-center justify-center mb-3 shadow-sm">
                                <TrashIcon className="w-7 h-7 text-red-600" />
                            </div>

                            <h3 className="text-lg font-semibold text-gray-800">
                                Eliminar movimiento
                            </h3>

                            <p className="text-sm text-gray-500 mt-1">
                                ¿Deseas eliminar este movimiento?
                            </p>

                        </div>

                        {/* INFO */}
                        <div className="mb-4 bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm">
                            <div className="text-gray-700">
                                <div><b>Cuenta:</b> {movimientoSeleccionado?.nroCuenta}</div>
                                <div><b>Concepto:</b> {movimientoSeleccionado?.concepto}</div>
                                <div><b>Monto:</b> {movimientoSeleccionado?.montoDebito || movimientoSeleccionado?.montoCredito}</div>
                            </div>
                        </div>

                        <div className="flex gap-3">

                            <button
                                onClick={() => setShowConfirmDelete(false)}
                                className="flex-1 border border-gray-300 py-2 rounded-lg"
                            >
                                Cancelar
                            </button>

                            <button
                                onClick={confirmarEliminar}
                                disabled={loadingDelete}
                                className="flex-1 bg-red-600 text-white py-2 rounded-lg"
                            >
                                {loadingDelete ? "Eliminando..." : "Eliminar"}
                            </button>

                        </div>

                    </div>
                </div>
            )}

            {showCargaMasivaModal && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

                    <div className="bg-white rounded-xl w-[500px] p-6">

                        <h3 className="text-lg font-semibold mb-4">
                            Carga masiva de movimientos
                        </h3>

                        <UploadBox
                            multiple={false}
                            accept=".xlsx,.xls,.csv"
                            files={archivoMasivo}
                            onChange={(file: any) => setArchivoMasivo(file)}
                            title="Sube tu archivo Excel"
                        />

                        <div className="flex gap-3 mt-6">

                            <button
                                onClick={() => {
                                    setShowCargaMasivaModal(false);
                                    setArchivoMasivo(null);
                                }}
                                className="flex-1 border py-2 rounded-lg"
                            >
                                Cancelar
                            </button>

                            <button
                                disabled={!archivoMasivo || loadingMasivo}
                                onClick={handleCargaMasiva}
                                className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
                            >
                                {loadingMasivo ? "Subiendo..." : "Procesar"}
                            </button>

                        </div>

                    </div>

                </div>
            )}

            {showEditModal && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

                    <div className="bg-white rounded-xl w-[420px] p-6">

                        <h3 className="text-lg font-semibold mb-4">
                            Editar concepto
                        </h3>

                        <input
                            type="text"
                            value={conceptoEdit}
                            onChange={(e) => setConceptoEdit(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2"
                            placeholder="Ingrese nuevo concepto"
                        />

                        <div className="flex gap-3 mt-6">

                            <button
                                onClick={() => setShowEditModal(false)}
                                className="flex-1 border py-2 rounded-lg"
                            >
                                Cancelar
                            </button>

                            <button
                                disabled={!conceptoEdit || loadingEdit}
                                onClick={handleGuardarConcepto}
                                className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
                            >
                                {loadingEdit ? "Guardando..." : "Guardar"}
                            </button>

                        </div>

                    </div>

                </div>
            )}
        </div>
    )
}

export default MovimientosContainer;
