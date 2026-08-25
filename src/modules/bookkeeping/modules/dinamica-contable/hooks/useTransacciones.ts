import { useEffect, useMemo, useState } from "react";
import { getTransaccionesDinamicaByPatrimonio } from "../service/dinamica-contable.service";
import { useDinamicaContableParams } from "../store/useDinamicaContableParams";

export const useTransacciones = (patrimonio: string) => {
    const [transacciones, setTransacciones] = useState<{ trx: number; descripcion: string }[]>([]);
    const [isFetching, setIsFetching] = useState(false);
    const [search, setSearch] = useState("");
    const localTransacciones = useDinamicaContableParams((state) =>  state.localTransacciones);

    useEffect(() => {
        if (!patrimonio) return;
        setSearch("");
        const fetch = async () => {
            setIsFetching(true);
            try {
                const response = await getTransaccionesDinamicaByPatrimonio(patrimonio);
                setTransacciones(response.data ?? []);
            } catch (error) {
                console.error("Error fetching transacciones:", error);
                setTransacciones([]);
            } finally {
                setIsFetching(false);
            }
        };
        fetch();
    }, [patrimonio]);

    const options = useMemo(() => {
        const backendOptions = transacciones.map((item, index) => ({
            label: `${item.trx} - ${item.descripcion}`,
            value: `${item.trx}|${index}`,
            trx: item.trx,
            descripcion: item.descripcion
        }));

        const localTransaccionesPorPatrimonio = localTransacciones.filter(
            (item) => item.patrimonio === patrimonio
        );

        return [
            ...backendOptions,
            ...localTransaccionesPorPatrimonio.filter((localItem) =>
                !backendOptions.some((backendItem) => backendItem.value === localItem.value)
            ),
        ];
    }, [transacciones, localTransacciones, patrimonio]);

    const filtered = useMemo(() => {
        if (search.length < 2) return options;
        const term = search.toLowerCase();
        return options.filter((opt) => opt.label.toLowerCase().includes(term));
    }, [options, search]);

    return {
        transaccionList: options,
        filteredTransacciones: filtered,
        searchTransaccion: search,
        handleSearchTransaccion: setSearch,
        isFetchingTransacciones: isFetching,
    };
};