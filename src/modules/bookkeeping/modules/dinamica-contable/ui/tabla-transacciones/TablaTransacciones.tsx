'use client';

import { useMutation } from "@tanstack/react-query";
import { useTablaTransacciones } from "./useTablaTransacciones";
import { toast } from "react-toastify";
import { TemplateReadySearch } from "modules/bookkeeping/components/TemplateReadySearch/TemplateReadySearch";
import { Box, Skeleton, TableRow, TableSortLabel, Tooltip } from "@mui/material";
import { ModalNuevaTransaccion } from "../modal-nueva-transaccion/ModalNuevaTransaccion";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { ModalReplicarTransaccion } from "../modal-replicar-transaccion/ModalReplicarTransaccion";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { COLUMNS_TRANSACCIONES } from "../../const";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { IDinamicaTransaccionItem } from "../../interface/dinamica-contable.interface";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { AddSquareIcon, PencilEditIcon, SearchIcon } from "@global/icons";
import TrashIcon from "@global/icons/modules/TrashIcon";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { ModalVerReglas } from "../modal-ver-reglas/ModalVerReglas";
import { eliminarTransaccion } from "../../service/dinamica-contable.service";
import { ModalEditarTransaccion } from "../modal-editar-transaccion/ModalEditarTransaccion";
import { CycleIcon } from "@global/icons/CycleIcon";
import { IconVer } from "@global/icons/IconVer";
import { IconEditar } from "@global/icons/IconEditar";
import { IconEliminar } from "@global/icons/IconEliminar";
import { IconReplicar } from "@global/icons/IconReplicar";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { getTipoMonedaLabel } from "modules/bookkeeping/modules/plan-contable-maestro/utils/cuentaMaestra.utils";

export const TablaTransacciones = () => {
    const setLoader = useLoaderStore((s) => s.setLoader);

    const {
        paginatedData,
        isLoading,
        isSearchActive,
        page,
        totalPages,
        setPage,
        refetchTransacciones,
        transaccionActiva,
        bodyRequest,
        patrimonioList,
        transaccionList,
        transaccionSeleccionadaValue,
        verModal,
        agregarModal,
        editarModal,
        eliminarModal,
        replicarModal,
        handleVer,
        handleAgregar,
        handleEditar,
        handleEliminar,
        handleReplicar,
        size,
        totalTransacciones,
        setUrlParams,
        sortKey,
        sortDir,
        handleSort,
    } = useTablaTransacciones();

    const { mutate: confirmarEliminar, isPending: isEliminando } = useMutation({
        mutationKey: ["eliminar-transaccion"],
        mutationFn: () => eliminarTransaccion(
            transaccionActiva!.trx,
            bodyRequest.patrimonio ?? "",
            String(transaccionActiva!.moneda)
        ),
        onMutate: () => setLoader(true),
        onSuccess: () => {
            toast.success("Transacción eliminada correctamente");
            eliminarModal.closeModal();
            refetchTransacciones();
        },
        onError: (error: any) => {
            toast.error(error?.data || "Error al eliminar la transacción");
        },
        onSettled: () => setLoader(false),
    });

    if (!isSearchActive) {
        return (
            <TemplateReadySearch
                title="Empieza tu búsqueda"
                desc="Selecciona Patrimonio y Moneda, luego presiona Buscar."
            />
        );
    }

    return (
        <Box>
            {verModal.open && transaccionActiva && (
                <ModalVerReglas
                    open={verModal.open}
                    onClose={verModal.closeModal}
                    transaccion={transaccionActiva}
                    patrimonio={bodyRequest.patrimonio ?? ""}
                    moneda={bodyRequest.moneda ?? ""}
                />
            )}

            {agregarModal.open && transaccionActiva && (
                <ModalNuevaTransaccion
                    open={agregarModal.open}
                    onClose={agregarModal.closeModal}
                    transaccionSeleccionada={transaccionSeleccionadaValue}
                    patrimonioSeleccionado={bodyRequest.patrimonio}
                    monedaSeleccionada={bodyRequest.moneda}
                    mode="row"
                    transaccionActiva={transaccionActiva}
                />
            )}

            {editarModal.open && transaccionActiva && (
                <ModalEditarTransaccion
                    open={editarModal.open}
                    onClose={editarModal.closeModal}
                    transaccion={transaccionActiva}
                    patrimonio={bodyRequest.patrimonio ?? ""}
                    onSuccess={() => {
                        editarModal.closeModal();
                        refetchTransacciones();
                    }}
                />
            )}

            {eliminarModal.open && transaccionActiva && (
                <CustomModalConfirmation
                    open={eliminarModal.open}
                    onClose={eliminarModal.closeModal}
                    onConfirm={() => confirmarEliminar()}
                    title="Eliminar transacción"
                    content={`Transacción: ${transaccionActiva.trx} - ${transaccionActiva.descripcion}`}
                    question="¿Está seguro de eliminar esta transacción?"
                    labelPrimary={isEliminando ? "Eliminando..." : "Eliminar"}
                    labelSecundary="Cancelar"
                />
            )}

            {replicarModal.open && transaccionActiva && (
                <ModalReplicarTransaccion
                    open={replicarModal.open}
                    onClose={replicarModal.closeModal}
                    transaccionSeleccionada={transaccionSeleccionadaValue}
                    patrimonioSeleccionado={bodyRequest.patrimonio}
                    monedaSeleccionada={bodyRequest.moneda}
                    patrimonioList={patrimonioList}
                    transaccionList={transaccionList}
                />
            )}

            {isLoading ? (
                <Skeleton variant="rectangular" height="400px" />
            ) : paginatedData.length === 0 ? (
                <TemplateReadySearch
                    title="Sin transacciones"
                    desc="No se encontraron transacciones para este patrimonio."
                />
            ) : (
                <>
                    <CustomTableContainer data={paginatedData as IDinamicaTransaccionItem[]}>
                        <CustomTableHead>
                            <TableRow>
                                {COLUMNS_TRANSACCIONES.map((col) => (
                                    <CustomTableCell key={col.key} align="center" width={`${col.width}px`}>
                                        {col.key === 'accion' ? col.label : (
                                            <TableSortLabel
                                                active={sortKey === col.key}
                                                direction={sortKey === col.key ? sortDir : 'asc'}
                                                onClick={() => handleSort(col.key as 'trx' | 'descripcion' | 'moneda')}
                                            >
                                                {col.label}
                                            </TableSortLabel>
                                        )}
                                    </CustomTableCell>
                                ))}
                            </TableRow>
                        </CustomTableHead>
                        <CustomTableBody>
                            {paginatedData.map((row, index) => (
                                <TableRow key={`${row.trx}-${index}`}>
                                    <CustomTableCell align="center">{row.trx}</CustomTableCell>
                                    <CustomTableCell align="center">{row.descripcion}</CustomTableCell>
                                    <CustomTableCell align="center">{getTipoMonedaLabel(row.moneda)}</CustomTableCell>
                                    <CustomTableCell align="center">
                                        <div className="flex items-center justify-center gap-2">
                                            <Tooltip title="Ver configuración">
                                                <button type="button" onClick={() => handleVer(row)} className="p-1 text-blue-400 hover:text-blue-600">
                                                    <IconVer/>
                                                </button>
                                            </Tooltip>
                                            <Tooltip title="Agregar reglas">
                                                <button type="button" onClick={() => handleAgregar(row)} className="p-1 text-green-600 hover:text-green-800">
                                                    <AddSquareIcon fontSize="small" />
                                                </button>
                                            </Tooltip>
                                            <Tooltip title="Editar nombre">
                                                <button type="button" onClick={() => handleEditar(row)} className="p-1 text-yellow-500 hover:text-yellow-700">
                                                    <IconEditar/>
                                                </button>
                                            </Tooltip>
                                            <Tooltip title="Eliminar">
                                                <button type="button" onClick={() => handleEliminar(row)} className="p-1 text-red-500 hover:text-red-700">
                                                    <IconEliminar/>
                                                </button>
                                            </Tooltip>
                                            <Tooltip title="Replicar">
                                                <button type="button" onClick={() => handleReplicar(row)} className="p-1 text-blue-300 hover:text-blue-500">
                                                    <IconReplicar/>
                                                </button>
                                            </Tooltip>
                                        </div>
                                    </CustomTableCell>
                                </TableRow>
                            ))}
                        </CustomTableBody>
                    </CustomTableContainer>

                    <div className="mt-4 flex justify-between px-2">
                        <TotalElementSelect
                            totalElement={totalTransacciones}
                            setUrlParams={setUrlParams}
                            lastOpntion={totalTransacciones}
                            size={size}
                        />
                        <PaginationTable
                            totalPages={totalPages}
                            pageParams={page}
                            setUrlParams={setUrlParams}
                        />
                    </div>
                </>
            )}
        </Box>
    );
};