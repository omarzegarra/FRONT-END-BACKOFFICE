"use client";

import { useState } from "react";
import MantenimientoFilters from "./components/filters/MantenimientoFilters";
import { useMantenimientoFilters } from "./hooks/useMantenimientoFilters";
import { useMantenimientoTable } from "./hooks/useMantenimientoTable";
import MantenimientoPagination from "./components/table/MantenimientoPagination";
import { useCategoriaModal } from "./hooks/useCategoriaModal";
import { useEntidadModal } from "./hooks/useEntidadModal";
import CategoriaModal from "./components/modals/CategoriaModal";
import EntidadModal from "./components/modals/EntidadModal";
import { useConfirmModal } from "./hooks/useConfirmModal";
import ConfirmModal from "./components/modals/ConfirmModal";
import { toast } from "react-toastify";
import CategoriaTable from "./components/table/CategoriaTable";
import EntidadTable from "./components/table/EntidadTable";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { desactivarCategoria, desactivarEntidad } from "./servicio/mantenimiento.service";

const MantenimientoContainer: React.FC = () => {

    const [tab, setTab] = useState<"categoria" | "entidad">("categoria");

    const filtersHook = useMantenimientoFilters();
    const [trigger, setTrigger] = useState(0);
    const tableHook = useMantenimientoTable(filtersHook.filtros, trigger, tab);
    const categoriaModal = useCategoriaModal(() => {
        tableHook.setPage(0);
        setTrigger(prev => prev + 1);
    });
    const entidadModal = useEntidadModal(() => {
        tableHook.setPage(0);
        setTrigger(prev => prev + 1);
    });
    const confirmModal = useConfirmModal();

    const handleChangeTab = (newTab: "categoria" | "entidad") => {
        setTab(newTab);
        filtersHook.limpiar();
        setTrigger(prev => prev + 1);
    };

    const handleBuscar = () => {
        tableHook.setPage(0);
        setTrigger(prev => prev + 1);
    };


    const categoriaData = tableHook.data.map((item) => ({
    id: item.id,
    nombre: item.entidad,
    tipoPago: item.tipoPago,
    estado: item.estado,
    }));

    const entidadData = tableHook.data.map((item) => ({
    id: item.id,
    tipoPago: item.tipoPago,
    entidad: item.entidad,
    categoria: item.categoria,
    estado: item.estado,
    }));

    return (
         <div className="p-4 space-y-4">
            <h1 className="text-xl font-semibold">
                Mantenimiento de Entidades de Pago
            </h1>

            {/* TABS */}
            <div className="flex gap-2 border-b pb-2">
                <button
                onClick={() => handleChangeTab("categoria")}
                className={`px-4 py-2 text-sm font-medium rounded-t-md 
                ${
                    tab === "categoria"
                    ? "bg-[#0E1B4D] text-white"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
                >
                Categorías
                </button>

                <button
                onClick={() => handleChangeTab("entidad")}
                className={`px-4 py-2 text-sm font-medium rounded-t-md 
                ${
                    tab === "entidad"
                    ? "bg-[#0E1B4D] text-white"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
                >
                Entidades de Pago
                </button>
            </div>

            {/* Filtros */}
            <MantenimientoFilters 
                tab={tab}
                {...filtersHook}
                buscar={handleBuscar}
                onOpenCategoria={categoriaModal.open}
                onOpenEntidad={entidadModal.openCreate}
                showCategoriaButton={tab === "categoria"}
                showEntidadButton={tab === "entidad"}
            />


            {/* Tabla */}
                  {tab === "categoria" ? (
            <CategoriaTable
                data={categoriaData}
                loading={tableHook.loading}
                size={tableHook.size}
                onEdit={categoriaModal.openEdit}
                onDelete={(id) => {
                    const item = categoriaData.find(c => c.id === id);
                    if (!item) return;
                    if (!item.estado) {
                        toast.warning("La categoría ya está inactiva");
                        return;
                    }
                    confirmModal.open({
                    title: "Desactivar categoría",
                    message: "¿Seguro que deseas desactivar esta categoría?",
                    onConfirm: async () => {
                            try {
                                const username = useAuthStore.getState().user;

                                await desactivarCategoria(id, username);

                                toast.success("Categoría desactivada");

                                setTrigger(prev => prev + 1);

                            } catch (e: any) {
                                console.log(e);
                                toast.error(
                                e?.response?.data?.message || "Error al desactivar Categoría"
                                );
                            }
                    },
                    });
                }}
            />
        ) : (
            <EntidadTable
                data={entidadData}
                loading={tableHook.loading}
                size={tableHook.size}
                onEdit={entidadModal.openEdit}
                onDelete={(id) => {
                    const item = entidadData.find(e => e.id === id);
                    if (!item) return;

                    if (!item.estado) {
                        toast.warning("La entidad ya está inactiva");
                        return;
                    }

                    confirmModal.open({
                        title: "Desactivar entidad",
                        message: "¿Seguro que deseas desactivar esta entidad?",
                        onConfirm: async () => {
                            try {
                                const username = useAuthStore.getState().user;

                                await desactivarEntidad(id, username);

                                toast.success("Entidad desactivada");

                                setTrigger(prev => prev + 1);

                            } catch (e: any) {
                                console.error(e);
                                toast.error(
                                    e?.response?.data?.message || "Error al desactivar entidad"
                                );
                            }
                        },
                    });
                }}
            />
        )}

            {/* Paginación */}
            <MantenimientoPagination
                page={tableHook.page}
                totalPages={tableHook.totalPages}
                size={tableHook.size}
                totalElements={tableHook.totalElements} 
                setPage={tableHook.setPage}
                setSize={tableHook.setSize}
            />

            <CategoriaModal 
                isOpen={categoriaModal.isOpen}
                nombre={categoriaModal.nombre}
                setNombre={categoriaModal.setNombre}
                onClose={categoriaModal.onClose}
                onSubmit={categoriaModal.onSubmit}
                editingId={categoriaModal.editingId}
            />

            <EntidadModal 
                isOpen={entidadModal.isOpen}
                mode={entidadModal.mode}
                nombre={entidadModal.nombre}
                categoriaId={entidadModal.categoriaId}
                tipoPagoId={entidadModal.tipoPagoId}
                tipoDocumentoId={entidadModal.tipoDocumentoId}
                numeroDocumento={entidadModal.numeroDocumento}
                codigoBanco={entidadModal.codigoBanco}
                nroCuenta={entidadModal.nroCuenta}
                bancos={entidadModal.bancos}
                categorias={entidadModal.categoriasModal.map(c => ({
                    value: String(c.id),
                    label: c.nombre
                }))}
                tiposPago={filtersHook.tiposPago.map(t => ({
                    value: String(t.id),
                    label: t.nombre
                }))}
                tiposDocumento={filtersHook.tiposDocumento.map(t => ({
                    value: t.id,
                    label: t.nombre,
                    min: t.longitudMin,
                    max: t.longitudMax
                }))}
                setNombre={entidadModal.setNombre}
                setCategoriaId={entidadModal.setCategoriaId}
                setTipoPagoId={entidadModal.setTipoPagoId}
                setTipoDocumentoId={entidadModal.setTipoDocumentoId}
                setNumeroDocumento={entidadModal.setNumeroDocumento}
                setCodigoBanco={entidadModal.setCodigoBanco}
                setNroCuenta={entidadModal.setNroCuenta}
                onClose={entidadModal.onClose}
                onSubmit={() =>
                    entidadModal.onSubmit(
                        filtersHook.tiposDocumento.map(t => ({
                        value: t.id,
                        min: t.longitudMin,
                        max: t.longitudMax
                        }))
                    )
                }
                handleTipoPagoChange={entidadModal.handleTipoPagoChange}
            />


            <ConfirmModal
                isOpen={confirmModal.isOpen}
                title={confirmModal.title}
                message={confirmModal.message}
                loading={confirmModal.loading}
                onConfirm={confirmModal.confirm}
                onCancel={confirmModal.close}
            />
        </div>
    );
};

export default MantenimientoContainer;