import { useEffect, useMemo, useState } from "react";
import { useDinamicaContableParams } from "../../store/useDinamicaContableParams";
import { IDinamicaTransaccionItem } from "../../interface/dinamica-contable.interface";
import { useModal } from "@global/hooks/useModal";
import { usePatrimonios } from "../../hooks/usePatrimonios";
import { useTransacciones } from "../../hooks/useTransacciones";
import { getTransaccionesDinamicaByPatrimonio } from "../../service/dinamica-contable.service";
import { useQuery, useQueryClient } from "@tanstack/react-query";

// const PAGE_SIZE = 10;

export const QUERY_KEY_TRANSACCIONES = "transacciones-por-patrimonio";

export const useTablaTransacciones = () => {
    const bodyRequest = useDinamicaContableParams((s) => s.bodyRequest);
    const queryClient = useQueryClient();

    // const [transacciones, setTransacciones] = useState<IDinamicaTransaccionItem[]>([]);
    // const [isLoading, setIsLoading] = useState(false);

    // const [page, setPage] = useState(1);
    const [page, setPage] = useState(1);
    const [size, setSize] = useState(10);
    const [transaccionActiva, setTransaccionActiva] = useState<IDinamicaTransaccionItem | null>(null);

    const busquedaTransaccion = useDinamicaContableParams(s => s.busquedaTransaccion);

    const verModal = useModal();
    const agregarModal = useModal();
    const editarModal = useModal();
    const eliminarModal = useModal();
    const replicarModal = useModal();
    // const totalPages = Math.max(1, Math.ceil(filteredTransacciones.length / size));
    // const paginatedData = useMemo(() => {
    //     const start = (page - 1) * size;
    //     return filteredTransacciones.slice(start, start + size);
    // }, [filteredTransacciones, page, size]);

    const { patrimonioList } = usePatrimonios();
    const { transaccionList } = useTransacciones(bodyRequest.patrimonio ?? "");

    const isSearchActive = Boolean(bodyRequest.patrimonio);

    const { data, isFetching: isLoading } = useQuery({
        queryKey: [QUERY_KEY_TRANSACCIONES, bodyRequest.patrimonio],
        queryFn: () => getTransaccionesDinamicaByPatrimonio(bodyRequest.patrimonio!),
        enabled: isSearchActive,
        select: (res) => res.data ?? [],
    });

    // useEffect(() => {
    //     if (!isSearchActive) {
    //         setTransacciones([]);
    //         return;
    //     }
    //     setPage(1);
    //     const fetch = async () => {
    //         setIsLoading(true);
    //         try {
    //             const response = await getTransaccionesDinamicaByPatrimonio(bodyRequest.patrimonio!);
    //             setTransacciones(response.data ?? []);
    //         } catch {
    //             setTransacciones([]);
    //         } finally {
    //             setIsLoading(false);
    //         }
    //     };
    //     fetch();
    // }, [bodyRequest.patrimonio, bodyRequest.moneda]);

    const transacciones = data ?? [];

    type SortKey = 'trx' | 'descripcion' | 'moneda';
    type SortDir = 'asc' | 'desc';

    const [sortKey, setSortKey] = useState<SortKey | null>(null);
    const [sortDir, setSortDir] = useState<SortDir>('asc');

    const handleSort = (key: SortKey) => {
        if (sortKey === key) {
            setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
        } else {
            setSortKey(key);
            setSortDir('asc');
        }
        setPage(1);
    };

    const filteredTransacciones = useMemo(() => {
        if (!busquedaTransaccion.trim()) return transacciones;
        const term = busquedaTransaccion.toLowerCase();
        return transacciones.filter(t =>
            t.descripcion.toLowerCase().includes(term)
        );
    }, [transacciones, busquedaTransaccion]);

    useEffect(() => { setPage(1); }, [busquedaTransaccion]);

    const sortedTransacciones = useMemo(() => {
        if (!sortKey) return filteredTransacciones;
        return [...filteredTransacciones].sort((a, b) => {
            const aVal = a[sortKey];
            const bVal = b[sortKey];
            if (typeof aVal === 'number' && typeof bVal === 'number') {
                return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
            }
            return sortDir === 'asc'
                ? String(aVal).localeCompare(String(bVal))
                : String(bVal).localeCompare(String(aVal));
        });
    }, [filteredTransacciones, sortKey, sortDir]);

    // const totalPages = Math.max(1, Math.ceil(transacciones.length / PAGE_SIZE));
    const totalPages = Math.max(1, Math.ceil(sortedTransacciones.length / size));

    const paginatedData = useMemo(() => {
        const start = (page - 1) * size;
        return sortedTransacciones.slice(start, start + size);
    }, [sortedTransacciones, page, size]);

    const setUrlParams = ({ page: p, size: s }: { page?: number; size?: number }) => {
        if (s !== undefined) { setSize(s); setPage(1); }
        else if (p !== undefined) { setPage(p); }
    };

    const refetchTransacciones = () => {
        queryClient.invalidateQueries({ queryKey: [QUERY_KEY_TRANSACCIONES] });
    };

    const openAccion = (modal: ReturnType<typeof useModal>, row: IDinamicaTransaccionItem) => {
        setTransaccionActiva(row);
        modal.openModal();
    };

    

    return {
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
        transaccionSeleccionadaValue: transaccionActiva ? `${transaccionActiva.trx}|0` : "",
        verModal,
        agregarModal,
        editarModal,
        eliminarModal,
        replicarModal,
        handleVer:      (row: IDinamicaTransaccionItem) => openAccion(verModal, row),
        handleAgregar:  (row: IDinamicaTransaccionItem) => openAccion(agregarModal, row),
        handleEditar:   (row: IDinamicaTransaccionItem) => openAccion(editarModal, row),
        handleEliminar: (row: IDinamicaTransaccionItem) => openAccion(eliminarModal, row),
        handleReplicar: (row: IDinamicaTransaccionItem) => openAccion(replicarModal, row),

        size,                                  // ← nuevo
        totalTransacciones: sortedTransacciones.length,
        sortKey,
        sortDir,
        handleSort,  // ← nuevo
        // setPage,
        setUrlParams,                          // ← nuevo
    };
};