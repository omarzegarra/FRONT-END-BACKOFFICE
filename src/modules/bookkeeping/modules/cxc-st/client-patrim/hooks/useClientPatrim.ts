'use client';

import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useQuery } from '@tanstack/react-query';
import { ClientePatrimonioItem, VinCuPatItem } from '../interfaces/client-patrim.interface';
import { findAllVinCuPat } from '../services/client-patrim.service';

export interface ClientPatrimForm {
    clientePatrimonio: string;
    ruc: string;
    estado: string;
}

const DEFAULT_VALUES: ClientPatrimForm = {
    clientePatrimonio: '',
    ruc: '',
    estado: '',
};

const ESTADO_LABEL: Record<number, string> = {
    0: 'Liquidado',
    1: 'Vigente',
    2: 'En liquidación',
    3: 'En ejecución',
};

// Inverso de ESTADO_LABEL: value del select -> código numérico del API
const ESTADO_VALUE_TO_CODE: Record<string, number> = {
    LIQUIDADO: 0,
    VIGENTE: 1,
    EN_LIQUIDACION: 2,
    EN_EJECUCION: 3,
};

const agruparPorCliente = (lista: VinCuPatItem[]): ClientePatrimonioItem[] => {
    const mapaClientes = new Map<number, ClientePatrimonioItem>();
    const mapaPatrimonios = new Map<number, Set<number>>();

    for (const item of lista) {
        if (!mapaClientes.has(item.CCLI01)) {
            mapaClientes.set(item.CCLI01, {
                ruc: item.NDOC01,
                nombreCliente: item.NOM_CLI,
                tipo: 'Cliente',
                numeroPatrimonios: 0,
                patrimonios: [],
            });
            mapaPatrimonios.set(item.CCLI01, new Set());
        }

        const patrimoniosVistos = mapaPatrimonios.get(item.CCLI01)!;
        if (patrimoniosVistos.has(item.CODEMP)) continue;
        patrimoniosVistos.add(item.CODEMP);

        const cliente = mapaClientes.get(item.CCLI01)!;
        cliente.patrimonios.push({
            nombrePatrimonio: item.NOMEMP,
            tipo: 'Patrimonio',
            estado: ESTADO_LABEL[item.ESTADO] ?? '',
        });
        cliente.numeroPatrimonios = cliente.patrimonios.length;
    }

    return Array.from(mapaClientes.values());
};

const normalize = (text: string) =>
    text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const filtrarLista = (lista: VinCuPatItem[], filtros: ClientPatrimForm): VinCuPatItem[] => {
    const ruc = filtros.ruc?.trim();
    const estadoCode = filtros.estado ? ESTADO_VALUE_TO_CODE[filtros.estado] : undefined;
    const seleccion = filtros.clientePatrimonio && filtros.clientePatrimonio !== 'TODOS'
        ? filtros.clientePatrimonio
        : undefined;

    // Si "seleccion" corresponde a un CCLI01 real (se eligió de la lista), se filtra
    // por coincidencia exacta. Si no (texto escrito sin seleccionar), se busca por
    // coincidencia de texto contra "NDOC01 - NOM_CLI"; sin coincidencias, no hay resultados.
    const esClienteValido = seleccion !== undefined && lista.some(item => String(item.CCLI01) === seleccion);
    const queryTexto = seleccion !== undefined && !esClienteValido ? normalize(seleccion) : undefined;

    return lista.filter((item) => {
        if (ruc && !item.NDOC01?.includes(ruc)) return false;
        if (estadoCode !== undefined && item.ESTADO !== estadoCode) return false;
        if (esClienteValido && String(item.CCLI01) !== seleccion) return false;
        if (queryTexto !== undefined && !normalize(`${item.NDOC01} - ${item.NOM_CLI}`).includes(queryTexto)) return false;
        return true;
    });
};

export const useClientPatrim = () => {
    const { control, handleSubmit, reset } = useForm<ClientPatrimForm>({
        defaultValues: DEFAULT_VALUES,
    });

    const [resultados, setResultados] = useState<ClientePatrimonioItem[]>([]);
    const [hasSearched, setHasSearched] = useState(false);
    const [page, setPage] = useState(1);
    const [size, setSize] = useState(5);

    // Se precarga una única vez y se cachea; los filtros se aplican en memoria
    // sobre esta lista en lugar de volver a llamar al API en cada búsqueda.
    const { data: listaCompleta, isLoading: cargando } = useQuery({
        queryKey: ['cxc-st-findAllVinCuPat'],
        queryFn: async () => {
            const response = await findAllVinCuPat();
            return response?.body?.lst ?? [];
        },
        staleTime: Infinity,
    });

    // Opciones del combo Cliente/Patrimonio: "Todos" + un registro por cliente
    // (CCLI01) devuelto por findAllVinCuPat, formateado como "NDOC01 - NOM_CLI"
    // y buscable por texto.
    const clientePatrimonioOptions = useMemo(() => {
        const unicos = new Map<number, string>();
        (listaCompleta ?? []).forEach((item) => {
            if (!unicos.has(item.CCLI01)) {
                unicos.set(item.CCLI01, `${item.NDOC01} - ${item.NOM_CLI.trim()}`);
            }
        });
        const clientes = Array.from(unicos.entries()).map(([ccli01, label]) => ({
            value: String(ccli01),
            label,
        }));
        return [{ value: 'TODOS', label: 'Todos' }, ...clientes];
    }, [listaCompleta]);

    const totalPages = Math.max(1, Math.ceil(resultados.length / size));

    const resultadosPagina = useMemo(() => {
        const start = (page - 1) * size;
        return resultados.slice(start, start + size);
    }, [resultados, page, size]);

    const onSubmit = (values: ClientPatrimForm) => {
        const filtrada = filtrarLista(listaCompleta ?? [], values);
        setResultados(agruparPorCliente(filtrada));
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

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        handleLimpiar,
        resultados,
        resultadosPagina,
        page,
        size,
        totalPages,
        handleChangePage: setPage,
        handleChangeSize,
        cargando,
        hasSearched,
        clientePatrimonioOptions,
        cargandoClientePatrimonioOptions: cargando,
    };
};
