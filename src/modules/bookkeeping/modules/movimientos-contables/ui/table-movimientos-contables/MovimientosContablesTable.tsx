import { Box, IconButton, Skeleton, TableCell, TableRow, TableSortLabel, Tooltip } from "@mui/material"
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody"
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell"
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer"
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead"
import { TemplateReadySearch } from "modules/bookkeeping/components/TemplateReadySearch/TemplateReadySearch"
import { COLUMNS_MOVIMIENTOS_CONTABLES } from "../../const/columns.const"
import { useMovimientosContablesTable } from "./useMovimientosContablesTable"
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable"
import { EyeFillIcon, PencilEditIcon } from "@global/icons"
import { ModalDetalleMovimientoContable } from "../modal-detalle-movimiento-contable/ModalDetalleMovimientoContable"
import { ModalEjecutarMotorContable } from "../modal-ejecutar-motor-contable/ModalEjecutarMotorContable"
import { ModalEditarMovimientoContable } from "../modal-editar-movimiento-contable/ModalEditarMovimientoContable"
import { currencyFormat, currencyFormat2 } from "@global/utils/currencyFormat"
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect"
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox"
import { useEffect, useMemo, useRef, useState } from "react"
import { IconEditar } from "@global/icons/IconEditar"
import { IconEliminar } from "@global/icons/IconEliminar"
import { ModalEliminarMovimientoContable } from "../modal-eliminar-movimiento-contable/ModalEliminarMovimientoContable"
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton"

export const MovimientosContablesTable = () => {

    const {
        dataTable,
        isFetchingDataTable,
        totalPages,
        page,
        setUrlParams,
        detalleOpen,
        detalleAsiento,
        isFetchingDetalle,
        handleOpenDetalle,
        handleCloseDetalle,
        movimientoSeleccionado,
        transaccionSeleccionada,
        motorContableOpen,
        movimientoParaEditar,
        handleOpenMotorContable,
        handleCloseMotorContable,
        patrimonio,
        editarMovimientoOpen,
        handleOpenEditarMovimiento, 
        handleCloseEditarMovimiento,
        totalElements,
        size,
        selectRow, handleSelectRow, toggleSelectAllRows,
        eliminarMovimientoOpen,
        movimientoParaEliminar,
        handleOpenEliminarMovimiento,
        handleCloseEliminarMovimiento,
        confirmarEliminar,
        isEliminating,
        eliminarSeleccionadosOpen,
        handleOpenEliminarSeleccionados,
        handleCloseEliminarSeleccionados,
        confirmarEliminarSeleccionados,
        sortKey,
        sortDir,
        handleSort,
    } = useMovimientosContablesTable();

    const anclaRef = useRef<HTMLDivElement>(null);
    const centinelaRef = useRef<HTMLTableRowElement>(null);
    const [limite, setLimite] = useState(50);
    const BLOQUE = 50;
    const total = dataTable.length;
    const visibles = dataTable.slice(0, limite);

    useEffect(() => {
        const cent = centinelaRef.current;
        if (!cent) return;
        const obs = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) setLimite((prev) => Math.min(total, prev + BLOQUE));
            },
            { rootMargin: "300px" }
        );
        obs.observe(cent);
        return () => obs.disconnect();
    }, [total, limite]);


    const { hasDraft, hasPending } = useMemo(() => {
        let hasDraft = false;
        let hasPending = false;
        for (const r of selectRow) {
            if (hasDraft && hasPending) break;
        }
        return { hasDraft, hasPending };
    }, [selectRow]);

    const selSet = useMemo(() => new Set(selectRow.map((r) => r.referencia)), [selectRow]);

    // const { totalDebe, totalHaber } = useMemo(() => {
    //     let totalDebe = 0;
    //     let totalHaber = 0;
    //     for (const r of dataTable) {
    //         if (r.debitoCredito === "D") totalDebe += r.monto;
    //         else totalHaber += r.monto;
    //     }
    //     return { totalDebe, totalHaber };
    // }, [dataTable]);

    const { totalDebe, totalHaber, totalMeDebe, totalMeHaber } = useMemo(() => {
        let totalDebe = 0, totalHaber = 0, totalMeDebe = 0, totalMeHaber = 0;
        for (const r of dataTable) {
            if (r.debitoCredito === "D") { totalDebe += r.monto; totalMeDebe += r.montoME; }
            else                         { totalHaber += r.monto; totalMeHaber += r.montoME; }
        }
        return { totalDebe, totalHaber, totalMeDebe, totalMeHaber };
    }, [dataTable]);

    useEffect(() => { setLimite(50); }, [dataTable]);

    return (
        <Box>
            <ModalDetalleMovimientoContable
                open={ detalleOpen || isFetchingDetalle }
                onClose={ handleCloseDetalle }
                data={ detalleAsiento }
                loading={ isFetchingDetalle }
                movimiento={ movimientoSeleccionado }
                transaccion={ transaccionSeleccionada }
            />

            <ModalEjecutarMotorContable
                open={ motorContableOpen }
                onClose={ handleCloseMotorContable }
                patrimonio={ patrimonio }
                initialValues={
                    movimientoParaEditar? {
                        monto: movimientoParaEditar.monto,
                        referencia: movimientoParaEditar.referencia,
                        descripcion: movimientoParaEditar.descripcion,
                        tipoCambio: movimientoParaEditar.tipoCambio
                    }: undefined
                }
            />

            <ModalEliminarMovimientoContable
                open={eliminarSeleccionadosOpen}
                onClose={handleCloseEliminarSeleccionados}
                cantidadSeleccionados={selectRow.length}
                onConfirm={confirmarEliminarSeleccionados}
                isPending={isEliminating}
            />

            <ModalEliminarMovimientoContable
                open={eliminarMovimientoOpen}
                onClose={handleCloseEliminarMovimiento}
                movimiento={movimientoParaEliminar}
                onConfirm={confirmarEliminar}
                isPending={isEliminating}
            />

            <ModalEditarMovimientoContable
                open={editarMovimientoOpen}
                onClose={handleCloseEditarMovimiento}
                movimiento={movimientoParaEditar}
                patrimonio={ patrimonio }
            />

            { dataTable.length === 0 && !isFetchingDataTable? (
                <TemplateReadySearch
                    title="Empieza tu búsqueda"
                    desc="Usa los filtros y presiona buscar para los movimientos contables"
                />
            ): (
                <>
                    { selectRow.length > 0 && (
                        <div className="flex justify-end mb-3">
                            <CustomButton
                                variant="danger"
                                sizes="sm"
                                onClick={handleOpenEliminarSeleccionados}
                                disabled={isEliminating}
                            >
                                Eliminar seleccionados ({selectRow.length})
                            </CustomButton>
                        </div>
                    )}
                    { isFetchingDataTable? (
                        <Skeleton variant="rectangular" height="400px"/>
                    ): (
                        <div ref={anclaRef}>
                            <CustomTableContainer data={dataTable}>
                                <CustomTableHead className="[&_th]:sticky [&_th]:top-0 [&_th]:z-[2] [&_th]:bg-skyblue-800">
                                    <TableRow>
                                        <TableCell align="center" width="50px">
                                            <CustomCheckbox
                                                checked={dataTable.length > 0 && selectRow.length === dataTable.length}
                                                indeterminate={selectRow.length > 0 && selectRow.length < dataTable.length}
                                                onChange={() => toggleSelectAllRows(dataTable)}
                                            />
                                        </TableCell>
                                        { COLUMNS_MOVIMIENTOS_CONTABLES.map((column) => (
                                            <CustomTableCell
                                                key={ column.key }
                                                align="center"
                                                width="200px"
                                            >
                                                { column.key === 'accion' ? column.label : (
                                                    <TableSortLabel
                                                        active={sortKey === column.key}
                                                        direction={sortKey === column.key ? sortDir : 'asc'}
                                                        onClick={() => handleSort(column.key)}
                                                    >
                                                        { column.label }
                                                    </TableSortLabel>
                                                )}
                                            </CustomTableCell>
                                        ))}
                                    </TableRow>
                                </CustomTableHead>

                                <CustomTableBody>
                                    { visibles.map((row, index) => (
                                        <TableRow key={`${ row.comprobante }-${ row.contador }-${ row.cuentaContable }-${ row.dia }-${ row.referencia }-${ index }`}>
                                            <CustomTableCell align="center">
                                                <CustomCheckbox checked={selSet.has(row.referencia)} onChange={() => handleSelectRow(row)} />
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.referencia }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.comprobante }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { `${ row.dia }/${ row.mes }/${ row.ano }` }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.cuentaContable }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.descripcion }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.tipoCambio === null || row.tipoCambio === 0 ? "SOLES" : "DOLARES" }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.debitoCredito === "D" ? currencyFormat(row.montoME) : "-" }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.debitoCredito === "H" ? currencyFormat(row.montoME) : "-" }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { currencyFormat2(row.tipoCambio, 3, 3) }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.debitoCredito === "D" ? currencyFormat(row.monto) : "-" }
                                            </CustomTableCell>
                                            <CustomTableCell align="center">
                                                { row.debitoCredito === "H" ? currencyFormat(row.monto) : "-" }
                                            </CustomTableCell>
                                            {/* <CustomTableCell align="center">
                                                { currencyFormat(row.montoME) }
                                            </CustomTableCell> */}
                                            {/* <CustomTableCell align="center">
                                                { row.debitoCredito }
                                            </CustomTableCell> */}
                                            {/* <CustomTableCell align="center">
                                                { row.usuario || "-" }
                                            </CustomTableCell> */}
                                            <CustomTableCell align="center">
                                                <div className="flex items-center justify-center gap-3">
                                                    <Tooltip title="Editar Asiento Contable">
                                                        <IconButton size="small" onClick={() => handleOpenEditarMovimiento(row)}>
                                                            <IconEditar />
                                                        </IconButton>
                                                    </Tooltip>
                                                    <Tooltip title="Eliminar Asiento Contable">
                                                        <IconButton size="small" onClick={() => handleOpenEliminarMovimiento(row)}>
                                                            <IconEliminar />
                                                        </IconButton>
                                                    </Tooltip>
                                                </div>
                                                
                                            </CustomTableCell>
                                        </TableRow>
                                    ))}
                                    <TableRow>
                                        <CustomTableCell align="center" colSpan={7} />
                                        <CustomTableCell align="center"><strong>{ currencyFormat(totalMeDebe) }</strong></CustomTableCell>
                                        <CustomTableCell align="center"><strong>{ currencyFormat(totalMeHaber) }</strong></CustomTableCell>
                                        <CustomTableCell align="center" />  {/* ACCIÓN vacío */}
                                        <CustomTableCell align="center"><strong>{ currencyFormat(totalDebe) }</strong></CustomTableCell>
                                        <CustomTableCell align="center"><strong>{ currencyFormat(totalHaber) }</strong></CustomTableCell>
                                        <CustomTableCell align="center" />  {/* ACCIÓN vacío */}
                                    </TableRow>
                                    {limite < total && (
                                        <tr ref={centinelaRef} style={{ height: 1 }} aria-hidden>
                                            <td colSpan={13} style={{ padding: 0, border: 0 }} />
                                        </tr>
                                    )}
                                </CustomTableBody>
                            </CustomTableContainer>
                        </div>
                    )}

                     <div className="mt-[25px] mb-3 flex justify-between">
                        {isFetchingDataTable ? (
                            <Skeleton variant="rectangular" width="400px" height={48} />
                        ) : (
                            <TotalElementSelect
                                totalElement={totalElements}
                                setUrlParams={setUrlParams}
                                lastOpntion={totalElements}
                                size={size}
                            />
                        )}
                        {isFetchingDataTable ? (
                            <Skeleton variant="rectangular" width="400px" height={48} />
                        ) : (
                            <PaginationTable
                                totalPages={totalPages}
                                setUrlParams={setUrlParams}
                                pageParams={page}
                            />
                        )}
                    </div>
                </>
            )}
        </Box>
    )
}