import { useEffect, useMemo, useState } from "react";
import { getPatrimoniosList } from "../service/dinamica-contable.service";

export const usePatrimonios = () => {
    const [patrimonios, setPatrimonios] = useState<{ subCodigo: string; nombre: string; schema: string; codigo: string; estado: string }[]>([]);
    const [isFetching, setIsFetching] = useState(false);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetch = async () => {
            setIsFetching(true);
            try {
                const response = await getPatrimoniosList();
                setPatrimonios(response.data ?? []);
            } catch (error) {
                console.error("Error fetching patrimonios:", error);
                setPatrimonios([]);
            } finally {
                setIsFetching(false);
            }
        };
        fetch();
    }, []);

    const options = useMemo(() =>
        patrimonios.map((item) => ({
            label: `${item.subCodigo} - ${item.nombre}`,
            value: String(item.schema),
        })),
    [patrimonios]);

    const filtered = useMemo(() => {
        if (search.length < 2) return options;
        const term = search.toLowerCase();
        return options.filter((opt) => opt.label.toLowerCase().includes(term));
    }, [options, search]);

    return {
        patrimonioList: options,
        filteredPatrimonio: filtered,
        searchPatrimonio: search,
        handleSearchPatrimonio: setSearch,
        isFetchingPatrimonios: isFetching,
        rawPatrimonios: patrimonios,
    };
};