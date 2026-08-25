'use client';

import { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { PatrimRow } from '../interfaces/patrim.interface';
import { findAllPatrim } from '../services/patrim.service';

export interface PatrimForm {
    patrimonio: string;
    ruc: string;
    estado: string;
}

const DEFAULT_VALUES: PatrimForm = {
    patrimonio: '',
    ruc: '',
    estado: '',
};

const ESTADO_LABEL: Record<number, string> = {
    0: 'Liquidado',
    1: 'Vigente',
    2: 'En liquidación',
    3: 'En ejecución',
};

// codSubg siempre se muestra con un mínimo de 3 dígitos (4 -> "004", 48 -> "048")
const formatCodSubg = (codSubg: number): string => String(codSubg).padStart(3, '0');

const normalize = (text: string) =>
    text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const filtrarLista = (lista: PatrimRow[], filtros: PatrimForm): PatrimRow[] => {
    let resultado = lista;
    if (filtros.patrimonio && filtros.patrimonio !== 'TODOS') {
        const codigoNumerico = Number(filtros.patrimonio);
        const esCodigoValido = !Number.isNaN(codigoNumerico) && lista.some(r => r.codSubg === codigoNumerico);
        if (esCodigoValido) {
            // Se eligió una opción real de la lista: coincidencia exacta por código.
            resultado = resultado.filter(r => r.codSubg === codigoNumerico);
        } else {
            // Texto escrito sin seleccionar de la lista: se busca por coincidencia de
            // texto y, si no hay ninguna, el resultado queda vacío (no "todos").
            const query = normalize(filtros.patrimonio);
            resultado = resultado.filter(r => normalize(`${r.codAS400} - ${r.patrimonio}`).includes(query));
        }
    }
    if (filtros.ruc) {
        resultado = resultado.filter(r => r.ruc.includes(filtros.ruc.trim()));
    }
    if (filtros.estado) {
        resultado = resultado.filter(r => r.estado === filtros.estado);
    }
    return resultado;
};

const QUERY_KEY = ['cxc-st-patrim-findEstPatr'];

export const usePatrim = () => {
    const { control, handleSubmit, reset } = useForm<PatrimForm>({
        defaultValues: DEFAULT_VALUES,
    });

    const queryClient = useQueryClient();
    const [resultados, setResultados] = useState<PatrimRow[]>([]);
    const [hasSearched, setHasSearched] = useState(false);
    const [page, setPage] = useState(1);
    const [size, setSize] = useState(5);

    // Se precarga una única vez y se cachea; los filtros del form se aplican
    // en memoria sobre esta lista en lugar de volver a llamar al API.
    const { data: todos = [], isLoading: cargando } = useQuery({
        queryKey: QUERY_KEY,
        queryFn: async (): Promise<PatrimRow[]> => {
            const response = await findAllPatrim();
            const lista = response?.body?.lst ?? [];
            return lista.map(item => ({
                codAS400: formatCodSubg(item.codSubg),
                ruc: String(item.ruc),
                patrimonio: item.nomEmp?.trim() ?? '',
                estado: ESTADO_LABEL[item.estado] ?? '',
                codSubg: item.codSubg,
            }));
        },
        staleTime: Infinity,
    });

    const totalPages = Math.max(1, Math.ceil(resultados.length / size));

    const resultadosPagina = useMemo(() => {
        const start = (page - 1) * size;
        return resultados.slice(start, start + size);
    }, [resultados, page, size]);

    // Opciones del combo Patrimonio: "codSubg - nombre", buscable por texto
    const patrimonioOptions = useMemo(() => {
        const unicos = new Map<number, string>();
        todos.forEach(r => unicos.set(r.codSubg, `${r.codAS400} - ${r.patrimonio}`));
        return Array.from(unicos.entries()).map(([value, label]) => ({
            value: String(value),
            label,
        }));
    }, [todos]);

    const onSubmit = (values: PatrimForm) => {
        setResultados(filtrarLista(todos, values));
        setPage(1);
        setHasSearched(true);
    };

    const handleLimpiar = () => {
        reset();
        setResultados([]);
        setPage(1);
        setHasSearched(false);
    };

    const handleChangeSize = (newSize: number) => {
        setSize(newSize);
        setPage(1);
    };

    const actualizarEstadoEnLista = (codSubg: number, nuevoEstado: string) => {
        queryClient.setQueryData<PatrimRow[]>(QUERY_KEY, prev =>
            (prev ?? []).map(r => (r.codSubg === codSubg ? { ...r, estado: nuevoEstado } : r)),
        );
        setResultados(prev =>
            prev.map(r => (r.codSubg === codSubg ? { ...r, estado: nuevoEstado } : r)),
        );
    };

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        handleLimpiar,
        actualizarEstadoEnLista,
        patrimonioOptions,
        resultados,
        resultadosPagina,
        page,
        size,
        totalPages,
        handleChangePage: setPage,
        handleChangeSize,
        cargando,
        hasSearched,
    };
};
