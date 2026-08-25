import { useForm } from "react-hook-form";
import { TodasTransaccionesResponse, TransaccionesFilterRequest } from "../../interface/dinamica-contable.interface";
import { useCallback, useEffect, useMemo, useState } from "react";
import { getTransacciones, replicarVariasTransacciones } from "../../service/dinamica-contable.service";
import { usePatrimonios } from "../../hooks/usePatrimonios";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";

const LIMIT = 50;

export interface FilaComparacion {
    codigoTransaccion: number;
    descripcion: string;
    moneda: number;
    libreria: string;
    esDiferencia: boolean;
    esBase: boolean;
}

export const useModalVerTodo = (open?: boolean, onClose?: () => void, patrimonioBase?: string) => {

    const modoComparacion = !!patrimonioBase;

    const {
        patrimonioList,
        filteredPatrimonio,
        searchPatrimonio,
        handleSearchPatrimonio,
        isFetchingPatrimonios,
    } = usePatrimonios();

    const nombreBase = useMemo(() =>
        patrimonioList.find(p => p.value === patrimonioBase)?.label?.split(" - ").slice(1).join(" - ").trim() ?? patrimonioBase ?? ""
    , [patrimonioList, patrimonioBase]);

    const { control, getValues, reset, watch } = useForm<TransaccionesFilterRequest>({
        defaultValues: {
            codigoTransaccion: undefined,
            descripcion: "",
            moneda: undefined,
            libreria: "",
        }
    });

    const libreriaSeleccionada = watch("libreria");
    const queryClient = useQueryClient();

    const [transacciones,       setTransacciones]       = useState<TodasTransaccionesResponse[]>([]);
    const [filasComparacion,    setFilasComparacion]    = useState<FilaComparacion[]>([]);
    const [patrimoniosComparar, setPatrimoniosComparar] = useState<string[]>([]);
    const [loading,  setLoading]  = useState(false);
    const [offset,   setOffset]   = useState(0);
    const [hasMore,  setHasMore]  = useState(true);

    useEffect(() => {
        if (open) {
            setOffset(0);
            setPatrimoniosComparar([]);
            reset();
            if (modoComparacion) {
                fetchComparacion([], 0);
            } else {
                fetchLista(getValues(), 0);
            }
        }
    }, [open]);

    useEffect(() => {
        if (!libreriaSeleccionada || !modoComparacion) return;
        if (libreriaSeleccionada !== patrimonioBase) {
            handleAgregarPatrimonio(libreriaSeleccionada);
        }
    }, [libreriaSeleccionada]);

    const fetchLista = useCallback(async (filters: TransaccionesFilterRequest, currentOffset: number) => {
        setLoading(true);
        try {
            const result = await getTransacciones({ ...filters, offset: currentOffset, limit: LIMIT });
            const lista = Array.isArray(result.data) ? result.data : [];
            setTransacciones(lista);
            setHasMore(lista.length === LIMIT);
        } catch {
            setTransacciones([]);
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchComparacion = useCallback(async (libreriasFiltro: string[], currentOffset: number) => {
        if (!patrimonioBase) return;
        setLoading(true);
        try {
            const todasLibrerias = [patrimonioBase, ...libreriasFiltro];

            const resultados = await Promise.all(
                todasLibrerias.map(lib =>
                    getTransacciones({ libreria: lib, offset: currentOffset, limit: LIMIT })
                        .then(r => ({ lib, data: Array.isArray(r.data) ? r.data : [] }))
                )
            );

            const porCodigo = new Map<number, Map<string, TodasTransaccionesResponse>>();
            for (const { lib, data } of resultados) {
                for (const item of data) {
                    if (!porCodigo.has(item.trx)) porCodigo.set(item.trx, new Map());
                    porCodigo.get(item.trx)!.set(lib, item);
                }
            }

            const filas: FilaComparacion[] = [];
            const codigosOrdenados = Array.from(porCodigo.keys()).sort((a, b) => a - b);

            for (const codigo of codigosOrdenados) {
                const porLib = porCodigo.get(codigo)!;
                const existeEnBase = porLib.has(patrimonioBase);

                for (const lib of todasLibrerias) {
                    const item = porLib.get(lib);
                    const hayDiferencia = todasLibrerias.some(l => !porLib.has(l));
                    filas.push(item ? {
                        codigoTransaccion: item.trx,
                        descripcion: item.descripcion,
                        moneda: item.moneda,
                        libreria: item.libreria,
                        esBase: lib === patrimonioBase,
                        esDiferencia: hayDiferencia,
                    } : null);
                }
            }

            setFilasComparacion(filas.filter(Boolean) as FilaComparacion[]);
            setHasMore(filas.length >= LIMIT * todasLibrerias.length);
        } catch {
            setFilasComparacion([]);
        } finally {
            setLoading(false);
        }
    }, [patrimonioBase]);

    const handleAgregarPatrimonio = (libreria: string) => {
        setPatrimoniosComparar(prev => {
            if (prev.includes(libreria)) return prev;
            const nuevos = [...prev, libreria];
            fetchComparacion(nuevos, 0);
            return nuevos;
        });
    };

    const handleRemoverPatrimonio = (libreria: string) => {
        setPatrimoniosComparar(prev => {
            const nuevos = prev.filter(p => p !== libreria);
            fetchComparacion(nuevos, 0);
            return nuevos;
        });
    };

    const handleBuscar = () => {
        setOffset(0);
        modoComparacion ? fetchComparacion(patrimoniosComparar, 0) : fetchLista(getValues(), 0);
    };

    const handleLimpiar = () => {
        reset();
        setPatrimoniosComparar([]);
        setOffset(0);
        modoComparacion ? fetchComparacion([], 0) : fetchLista({}, 0);
    };

    const handlePageChange = (newOffset: number) => {
        setOffset(newOffset);
        modoComparacion ? fetchComparacion(patrimoniosComparar, newOffset) : fetchLista(getValues(), newOffset);
    };

    const [seleccionadosBase, setSeleccionadosBase] = useState<number[]>([]);
    const [seleccionadosComparadas, setSeleccionadosComparadas] = useState<number[]>([]);

    const toggleSeleccionBase = (codigo: number) => {
        setSeleccionadosBase(prev =>
            prev.includes(codigo) ? prev.filter(c => c !== codigo) : [...prev, codigo]
        );
    };

    const toggleSeleccionComparadas = (codigo: number) => {
        setSeleccionadosComparadas(prev =>
            prev.includes(codigo) ? prev.filter(c => c !== codigo) : [...prev, codigo]
        );
    };

    const handleReplicarHaciaComparada = async () => {
        if (!patrimonioBase) return;
        setLoading(true);
        try {
            const transaccionesSeleccionadas = filasComparacion
                .filter(f => f.esBase && seleccionadosBase.includes(f.codigoTransaccion))
                .map(f => ({ trx: f.codigoTransaccion, moneda: f.moneda }));

            await Promise.all(
                patrimoniosComparar.map(destino =>
                    replicarVariasTransacciones({
                        patrimonioOrigen: patrimonioBase,
                        patrimonioDestino: destino,
                        transacciones: transaccionesSeleccionadas,
                    })
                )
            );

            toast.success("Transacciones replicadas correctamente.");
            queryClient.invalidateQueries({ queryKey: ["transacciones-por-patrimonio"] });
            setSeleccionadosBase([]);
            await fetchComparacion(patrimoniosComparar, offset);
        } catch {
            toast.error("Error al replicar las transacciones.");
        } finally {
            setLoading(false);
        }
    };

    const handleReplicarHaciaBase = async () => {
        if (!patrimonioBase) return;
        setLoading(true);
        try {
            const transaccionesAgrupadas = new Map<string, { trx: number; moneda: number; }[]>();

            filasComparacion
                .filter(f => !f.esBase && seleccionadosComparadas.includes(f.codigoTransaccion))
                .forEach(f => {
                    if (!transaccionesAgrupadas.has(f.libreria)) {
                        transaccionesAgrupadas.set(f.libreria, []);
                    }
                    transaccionesAgrupadas.get(f.libreria)!.push({ trx: f.codigoTransaccion, moneda: f.moneda });
                });

            await Promise.all(
                Array.from(transaccionesAgrupadas.entries()).map(([origen, transacciones]) =>
                    replicarVariasTransacciones({
                        patrimonioOrigen: origen,
                        patrimonioDestino: patrimonioBase,
                        transacciones,
                    })
                )
            );

            toast.success("Transacciones replicadas correctamente.");
            queryClient.invalidateQueries({ queryKey: ["transacciones-por-patrimonio"] });
            setSeleccionadosComparadas([]);
            await fetchComparacion(patrimoniosComparar, offset);
        } catch {
            toast.error("Error al replicar las transacciones.");
        } finally {
            setLoading(false);
        }
    };

    return {
        modoComparacion,
        nombreBase,
        patrimonioBase,
        transacciones,
        filasComparacion,
        patrimoniosList: searchPatrimonio.length >= 2 ? filteredPatrimonio : patrimonioList,
        isFetchingPatrimonios,
        handleSearchPatrimonio,
        patrimoniosComparar,
        handleAgregarPatrimonio,
        handleRemoverPatrimonio,
        loading,
        control,
        offset,
        limit: LIMIT,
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
    };
};