import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useMovimientosContablesParams } from "../../store/useMovimientosContablesParams";
import { useMovimientosContablesQuery } from "../../store/useMovimientosContablesQuery";
import { useMemo, useState } from "react";
import { EliminarMovimientoRequest, IMovimientosContablesItem } from "../../interface/movimientosContables.interface";
import { eliminarMovimientoContable, getMovimientoContableDetalle } from "../../service/movimientos-contables.service";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";

export const useMovimientosContablesTable = () => {

    const setUrlParams = useMovimientosContablesParams((s) => s.setUrlParams);
    const urlParams = useMovimientosContablesParams((s) => s.urlParams);
    const bodyRequest = useMovimientosContablesParams((s) => s.bodyRequest);

    const [ detalleOpen, setDetalleOpen ] = useState(false);
    const [ detalleAsiento, setDetalleAsiento ] = useState<IMovimientosContablesItem[]>([]);
    const [ movimientoSeleccionado, setMovimientoSeleccionado ] = useState<IMovimientosContablesItem | null>(null);

    const [ motorContableOpen, setMotorContableOpen ] = useState(false);
    const [ movimientoParaEditar, setMovimientoParaEditar ] = useState<IMovimientosContablesItem | null>(null);

    const [editarMovimientoOpen, setEditarMovimientoOpen] = useState(false);

    const [eliminarMovimientoOpen, setEliminarMovimientoOpen] = useState(false);
    const [movimientoParaEliminar, setMovimientoParaEliminar] = useState<IMovimientosContablesItem | null>(null);

    const handleOpenEditarMovimiento = (row: IMovimientosContablesItem) => {
        setMovimientoParaEditar(row);
        setEditarMovimientoOpen(true);
    };

    const { handleSelectRow, selectRow, resetSelectRow, toggleSelectAllRows } = useRowSelect<IMovimientosContablesItem>();

    const [eliminarSeleccionadosOpen, setEliminarSeleccionadosOpen] = useState(false);

    const buildFecha = (r: IMovimientosContablesItem) => `${r.ano}-${String(r.mes).padStart(2, '0')}-${String(r.dia).padStart(2, '0')}`;

    const handleCloseEditarMovimiento = () => {
        setEditarMovimientoOpen(false);
        setMovimientoParaEditar(null);
    };

    const { page, size } = urlParams;

    const queryClient = useQueryClient();
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { data, isFetching } = useMovimientosContablesQuery({
        page,
        size,
        ...bodyRequest
    });

    const { mutate: consultarDetalle, isPending: isFetchingDetalle } = useMutation({
        mutationKey: [ "get-movimiento-contable-detalle" ],
        mutationFn: getMovimientoContableDetalle,
        onSuccess: (response) => {
            toast.success(response.message || "Asiento(s) eliminado(s) correctamente");
            queryClient.invalidateQueries({ queryKey: ["get-movimientos-contables"] });
            setEliminarMovimientoOpen(false);
            setMovimientoParaEliminar(null);
            setEliminarSeleccionadosOpen(false);
            resetSelectRow();
        },
    });

    const handleOpenDetalle = (row: IMovimientosContablesItem) => {
        if (!bodyRequest.patrimonio) {
            return;
        }

        setMovimientoSeleccionado(row);

        consultarDetalle({
            patrimonio: bodyRequest.patrimonio,
            contador: row.contador
        });
    };

    const handleCloseDetalle = () => {
        setDetalleOpen(false);
        setDetalleAsiento([]);
        setMovimientoSeleccionado(null);
    };

    const handleOpenMotorContable = (row: IMovimientosContablesItem) => {
        setMovimientoParaEditar(row);
        setMotorContableOpen(true);
    }

    const handleCloseMotorContable = () => {
        setMotorContableOpen(false);
        setMovimientoParaEditar(null);
    }

    const handleOpenEliminarMovimiento = (row: IMovimientosContablesItem) => {
        setMovimientoParaEliminar(row);
        setEliminarMovimientoOpen(true);
    };

    const handleCloseEliminarMovimiento = () => {
        setEliminarMovimientoOpen(false);
        setMovimientoParaEliminar(null);
    };

    const hasFilters = Boolean(bodyRequest.patrimonio);
    const items = data?.data.items?? [];
    const pagination = data?.data.pagination;

    const SORT_FIELD_MAP: Record<string, (r: IMovimientosContablesItem) => string | number> = {
        contador:    (r) => r.referencia,
        comprobante: (r) => r.comprobante,
        fecha:       (r) => r.ano * 10000 + r.mes * 100 + r.dia,
        cuenta:      (r) => r.cuentaContable,
        descripcion: (r) => r.descripcion,
        moneda:      (r) => (r.tipoCambio === null || r.tipoCambio === 0) ? 0 : 1,
        meDebe:      (r) => r.debitoCredito === "D" ? r.montoME : 0,
        meHaber:     (r) => r.debitoCredito === "H" ? r.montoME : 0,
        tipoCambio:  (r) => r.tipoCambio,
        debe:        (r) => r.debitoCredito === "D" ? r.monto : 0,
        haber:       (r) => r.debitoCredito === "H" ? r.monto : 0,
    };

    const [sortKey, setSortKey] = useState<string | null>(null);
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

    const handleSort = (key: string) => {
        if (sortKey === key) {
            setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
        } else {
            setSortKey(key);
            setSortDir('asc');
        }
    };

    const sortedItems = useMemo(() => {
        if (!sortKey || !SORT_FIELD_MAP[sortKey]) return items;
        const getter = SORT_FIELD_MAP[sortKey];
        return [...items].sort((a, b) => {
            const aVal = getter(a);
            const bVal = getter(b);
            if (typeof aVal === 'number' && typeof bVal === 'number') {
                return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
            }
            return sortDir === 'asc'
                ? String(aVal).localeCompare(String(bVal))
                : String(bVal).localeCompare(String(aVal));
        });
    }, [items, sortKey, sortDir]);

    const { mutate: eliminarMovimiento, isPending: isEliminating } = useMutation({
        mutationFn: (body: EliminarMovimientoRequest) => {
            setLoader(true);
            return eliminarMovimientoContable(body);
        },
        onSuccess: (response) => {
            toast.success(response.message || "Asiento(s) eliminado(s) correctamente");
            queryClient.invalidateQueries({ queryKey: ["get-movimientos-contables"] });
            setEliminarMovimientoOpen(false);
            setMovimientoParaEliminar(null);
            setEliminarSeleccionadosOpen(false);
            resetSelectRow();
        },
        onError: (error: any) => toast.error(error.message),
        onSettled: () => setLoader(false),
    });

    const confirmarEliminar = () => {
        if (!movimientoParaEliminar || !bodyRequest.patrimonio) return;
        eliminarMovimiento({
            patrimonio: bodyRequest.patrimonio,
            asientos: [{
                comprobante: movimientoParaEliminar.comprobante,
                referencia: movimientoParaEliminar.referencia,
                fecha: buildFecha(movimientoParaEliminar),
            }]
        });
    };

    const confirmarEliminarSeleccionados = () => {
        if (!selectRow.length || !bodyRequest.patrimonio) return;
        eliminarMovimiento({
            patrimonio: bodyRequest.patrimonio,
            asientos: selectRow.map(r => ({
                comprobante: r.comprobante,
                referencia: r.referencia,
                fecha: buildFecha(r),
            }))
        });
    };

    if (!hasFilters) {
        return {
            dataTable: [],
            isFetchingDataTable: false,
            totalElements: 0,
            totalPages: 0,
            detalleOpen: false,
            detalleAsiento: [],
            isFetchingDetalle: false,
            handleOpenDetalle,
            handleCloseDetalle,
            motorContableOpen: false,
            movimientoParaEditar: null as IMovimientosContablesItem | null,
            handleOpenMotorContable,
            handleCloseMotorContable,
            patrimonio: bodyRequest.patrimonio?? "",
            ...urlParams,
            setUrlParams,
            movimientoSeleccionado,
            transaccionSeleccionada: null,
            editarMovimientoOpen,
            handleOpenEditarMovimiento,
            handleCloseEditarMovimiento,
            selectRow, handleSelectRow, toggleSelectAllRows,
            eliminarMovimientoOpen,
            movimientoParaEliminar,
            handleOpenEliminarMovimiento,
            handleCloseEliminarMovimiento,
            confirmarEliminar,
            isEliminating,
            eliminarSeleccionadosOpen,
            handleOpenEliminarSeleccionados: () => setEliminarSeleccionadosOpen(true),
            handleCloseEliminarSeleccionados: () => setEliminarSeleccionadosOpen(false),
            confirmarEliminarSeleccionados,

            sortKey: null as string | null,
            sortDir: 'asc' as 'asc' | 'desc',
            handleSort: (_key: string) => {},
        };
    }

    return {
        dataTable: sortedItems,   // antes era: items
        sortKey,
        sortDir,
        handleSort,
        isFetchingDataTable: isFetching,
        totalElements: pagination?.totalItems?? 0,
        totalPages: pagination?.totalPages?? 0,
        detalleOpen,
        detalleAsiento,
        isFetchingDetalle,
        handleOpenDetalle,
        handleCloseDetalle,
        motorContableOpen,
        movimientoParaEditar,
        handleOpenMotorContable,
        handleCloseMotorContable,
        patrimonio: bodyRequest.patrimonio?? "",
        ...urlParams,
        setUrlParams,
        movimientoSeleccionado,
        transaccionSeleccionada: bodyRequest.transacciones,
        editarMovimientoOpen,
        handleOpenEditarMovimiento,
        handleCloseEditarMovimiento,
        selectRow, handleSelectRow, toggleSelectAllRows,
        eliminarMovimientoOpen,
        movimientoParaEliminar,
        handleOpenEliminarMovimiento,
        handleCloseEliminarMovimiento,
        confirmarEliminar,
        isEliminating,
        eliminarSeleccionadosOpen,
        handleOpenEliminarSeleccionados: () => setEliminarSeleccionadosOpen(true),
        handleCloseEliminarSeleccionados: () => setEliminarSeleccionadosOpen(false),
        confirmarEliminarSeleccionados,
    };
};