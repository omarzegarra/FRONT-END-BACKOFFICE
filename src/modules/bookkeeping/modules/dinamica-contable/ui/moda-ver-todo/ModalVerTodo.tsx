import { CustomModal } from "@ui/CustomModal/CustomModal";
import { FilaComparacion, useModalVerTodo } from "./useModalVerTodo";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { Box, Chip, Skeleton, TableRow } from "@mui/material";
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer";
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody";
import { TodasTransaccionesResponse } from "../../interface/dinamica-contable.interface";
import { TemplateReadySearch } from "modules/bookkeeping/components/TemplateReadySearch/TemplateReadySearch";
import { COLUMNS_BASE, COLUMNS_COMPARACION, COLUMNS_LISTA } from "../../const";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";

interface IModalVerTodoProps {
    open?: boolean;
    onClose?: () => void;
    patrimonioBase?: string;
}

export const ModalVerTodo = ({ open, onClose, patrimonioBase }: IModalVerTodoProps) => {

    const {
        modoComparacion,
        nombreBase,
        transacciones,
        filasComparacion,
        patrimoniosList,
        isFetchingPatrimonios,
        handleSearchPatrimonio,
        patrimoniosComparar,
        handleRemoverPatrimonio,
        loading,
        control,
        offset,
        limit,
        hasMore,
        handleBuscar,
        handleLimpiar,
        handlePageChange,
        seleccionadosBase,
        seleccionadosComparadas,
        toggleSeleccionBase,
        toggleSeleccionComparadas,
        handleReplicarHaciaComparada,
        handleReplicarHaciaBase,
    } = useModalVerTodo(open, onClose, patrimonioBase);

    const currentPage = Math.floor(offset / limit) + 1;
    const filasBase      = filasComparacion.filter(f => f.esBase);
    const filasComparadas = filasComparacion.filter(f => !f.esBase);

    

    return (
        <CustomModal width="1200px" open={open} onClose={onClose}>
            <div className="flex flex-col gap-4">

                <h3 className="font-medium text-xl text-blue-400 lg:text-3xl">
                    {modoComparacion ? `Comparación — ${nombreBase}` : "Ver Todo"}
                </h3>

                {modoComparacion ? (
                    <div className="flex flex-col gap-3">
                        <div className="grid grid-cols-12 gap-4 items-end">
                            <div className="col-span-12 lg:col-span-8">
                                <CustomSearchInput
                                    name="libreria"
                                    label="Agregar patrimonio a comparar"
                                    control={control}
                                    width="100%"
                                    options={patrimoniosList}
                                    onSearch={handleSearchPatrimonio}
                                    loading={isFetchingPatrimonios}
                                    placeholder="Digite nombre del patrimonio"
                                    variant="secondary"
                                />
                            </div>
                            <div className="col-span-6 lg:col-span-2">
                                <button type="button" className="w-full h-12 btn-blue" onClick={handleBuscar}>
                                    Buscar
                                </button>
                            </div>
                            <div className="col-span-6 lg:col-span-2">
                                <button type="button" className="w-full h-12 btn-white-blue" onClick={handleLimpiar}>
                                    Limpiar
                                </button>
                            </div>
                        </div>

                        {patrimoniosComparar.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                <Chip label={`Base: ${nombreBase}`} color="primary" size="small" />
                                {patrimoniosComparar.map(lib => (
                                    <Chip
                                        key={lib}
                                        label={lib}
                                        size="small"
                                        onDelete={() => handleRemoverPatrimonio(lib)}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                ) : (

                    <div className="grid grid-cols-12 gap-4 items-end">
                        <div className="col-span-12 lg:col-span-3">
                            <CustomSearchInput
                                name="codigoTransaccion"
                                label="Código"
                                control={control}
                                width="100%"
                                options={[]}
                                placeholder="Buscar por código"
                                variant="secondary"
                            />
                        </div>
                        <div className="col-span-12 lg:col-span-3">
                            <CustomSearchInput
                                name="descripcion"
                                label="Descripción"
                                control={control}
                                width="100%"
                                options={[]}
                                placeholder="Buscar descripción"
                                variant="secondary"
                            />
                        </div>
                        <div className="col-span-12 lg:col-span-2">
                            <CustomSelectForms
                                name="moneda"
                                label="Moneda"
                                control={control}
                                options={[
                                    { label: "Todas",   value: "" },
                                    { label: "Soles",   value: "1" },
                                    { label: "Dólares", value: "2" },
                                ]}
                                width="100%"
                                variant="secondary"
                            />
                        </div>
                        <div className="col-span-12 lg:col-span-2">
                            <CustomSearchInput
                                name="libreria"
                                label="Librería"
                                control={control}
                                width="100%"
                                options={[]}
                                placeholder="Ej: PATRIM001"
                                variant="secondary"
                            />
                        </div>
                        <div className="col-span-6 lg:col-span-1">
                            <button type="button" className="w-full h-12 btn-blue" onClick={handleBuscar}>
                                Buscar
                            </button>
                        </div>
                        <div className="col-span-6 lg:col-span-1">
                            <button type="button" className="w-full h-12 btn-white-blue" onClick={handleLimpiar}>
                                Limpiar
                            </button>
                        </div>
                    </div>
                )}

                <Box>
                    {loading ? (
                        <Skeleton variant="rectangular" height="400px" />
                    ) : modoComparacion ? (
                        <div className="grid grid-cols-2 gap-4">

    <div>
        <div className="mb-2 text-sm font-medium text-blue-200 bg-blue-50 px-3 py-2 rounded-md flex items-center justify-between">
            <span>Base: {nombreBase} ({patrimonioBase})</span>
            {seleccionadosBase.length > 0 && (
                <button type="button" className="btn-blue px-3 py-1 text-xs flex items-center gap-1" onClick={handleReplicarHaciaComparada}>
                    Replicar <span>→</span>
                </button>
            )}
        </div>
        { filasBase.length === 0 && !loading ? (
            <TemplateReadySearch title="Sin registros" desc="No hay transacciones para este patrimonio." />
        ) : (
            <CustomTableContainer<FilaComparacion> data={filasBase}>
                <CustomTableHead>
                    <TableRow>
                        <CustomTableCell align="center" width="40px" />
                        {COLUMNS_BASE.map(col => (
                            <CustomTableCell key={col.key} align="center">{col.label}</CustomTableCell>
                        ))}
                    </TableRow>
                </CustomTableHead>
                <CustomTableBody>
                    {filasBase.map((row, i) => (
                        <TableRow
                            key={`base-${row.codigoTransaccion}-${i}`}
                            sx={{ backgroundColor: row.esDiferencia ? "rgba(239,68,68,0.08)" : "inherit" }}
                        >
                            <CustomTableCell align="center">
                                {row.esDiferencia && (
                                    <CustomCheckbox
                                        checked={seleccionadosBase.includes(row.codigoTransaccion)}
                                        onChange={() => toggleSeleccionBase(row.codigoTransaccion)}
                                    />
                                )}
                            </CustomTableCell>
                            <CustomTableCell align="center">{row.codigoTransaccion}</CustomTableCell>
                            <CustomTableCell align="center">{row.descripcion}</CustomTableCell>
                            <CustomTableCell align="center">{row.moneda || "—"}</CustomTableCell>
                        </TableRow>
                    ))}
                </CustomTableBody>
            </CustomTableContainer>
        )}
    </div>
    
    <div>
        <div className="mb-2 text-sm font-medium text-white bg-blue-200 px-3 py-2 rounded-md flex items-center justify-between">
            <span>{patrimoniosComparar.length === 0 ? "Selecciona un patrimonio para comparar" : `Comparando: ${patrimoniosComparar.join(", ")}`}</span>
            {seleccionadosComparadas.length > 0 && (
                <button type="button" className="btn-white bg-white rounded-md text-blue-200 px-3 py-1 text-xs flex items-center gap-1" onClick={handleReplicarHaciaBase}>
                    <span>←</span> Replicar
                </button>
            )}
        </div>
        {patrimoniosComparar.length === 0 ? (
            <TemplateReadySearch title="Sin selección" desc="Agrega un patrimonio para comparar." />
        ) : (
            <CustomTableContainer<FilaComparacion> data={filasComparadas}>
                <CustomTableHead>
                    <TableRow>
                        <CustomTableCell align="center" width="40px" />
                        {COLUMNS_COMPARACION.map(col => (
                            <CustomTableCell key={col.key} align="center">{col.label}</CustomTableCell>
                        ))}
                    </TableRow>
                </CustomTableHead>
                <CustomTableBody>
                    {filasComparadas.map((row, i) => (
                        <TableRow
                            key={`comp-${row.codigoTransaccion}-${row.libreria}-${i}`}
                            sx={{ backgroundColor: row.esDiferencia ? "rgba(239,68,68,0.08)" : "inherit" }}
                        >
                            <CustomTableCell align="center">
                                {row.esDiferencia && (
                                    <CustomCheckbox
                                        checked={seleccionadosComparadas.includes(row.codigoTransaccion)}
                                        onChange={() => toggleSeleccionComparadas(row.codigoTransaccion)}
                                    />
                                )}
                            </CustomTableCell>
                            <CustomTableCell align="center">{row.codigoTransaccion}</CustomTableCell>
                            <CustomTableCell align="center"><span className="text-xs">{row.descripcion}</span></CustomTableCell>
                            <CustomTableCell align="center">{row.moneda || "—"}</CustomTableCell>
                            <CustomTableCell align="center">{row.libreria}</CustomTableCell>
                            <CustomTableCell align="center">
                                {row.esDiferencia ? (
                                    <span className="text-xs font-medium text-red-500">Diferencia</span>
                                ) : (
                                    <span className="text-xs font-medium text-green-500">Coincide</span>
                                )}
                            </CustomTableCell>
                        </TableRow>
                    ))}
                </CustomTableBody>
            </CustomTableContainer>
        )}
    </div>
</div>

                    ) : (
                        transacciones.length === 0 && !loading ? (
                            <TemplateReadySearch
                                title="Sin resultados"
                                desc="Usa los filtros y presiona buscar para ver las transacciones."
                            />
                        ) : (
                            <CustomTableContainer<TodasTransaccionesResponse> data={transacciones}>
                                <CustomTableHead>
                                    <TableRow>
                                        {COLUMNS_LISTA.map(col => (
                                            <CustomTableCell key={col.key} align="center" width="200px">
                                                {col.label}
                                            </CustomTableCell>
                                        ))}
                                    </TableRow>
                                </CustomTableHead>
                                <CustomTableBody>
                                    {transacciones.map((row, i) => (
                                        <TableRow key={`${row.trx}-${row.libreria}-${i}`}>
                                            <CustomTableCell align="center">{row.trx}</CustomTableCell>
                                            <CustomTableCell align="center">{row.descripcion}</CustomTableCell>
                                            <CustomTableCell align="center">{row.moneda}</CustomTableCell>
                                            <CustomTableCell align="center">{row.libreria}</CustomTableCell>
                                        </TableRow>
                                    ))}
                                </CustomTableBody>
                            </CustomTableContainer>
                        )
                    )}
                </Box>

                <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>Página {currentPage} · {(modoComparacion ? filasComparacion : transacciones).length} registros</span>
                    <div className="flex gap-2">
                        <button
                            type="button"
                            className="h-10 px-4 btn-white-blue disabled:opacity-40"
                            disabled={offset === 0 || loading}
                            onClick={() => handlePageChange(offset - limit)}
                        >
                            Anterior
                        </button>
                        <button
                            type="button"
                            className="h-10 px-4 btn-white-blue disabled:opacity-40"
                            disabled={!hasMore || loading}
                            onClick={() => handlePageChange(offset + limit)}
                        >
                            Siguiente
                        </button>
                    </div>
                </div>

            </div>
        </CustomModal>
    );
};