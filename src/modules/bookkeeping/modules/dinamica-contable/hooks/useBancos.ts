import { useEffect, useMemo, useState } from "react";
import { getBancosList } from "../service/bancos.service";
import { IBancosItem } from "../interface/bancos.interface";

export const useBancos = (patrimonio: string) => {
    const [ bancos, setBancos ] = useState<IBancosItem[]>([]);
    const [ isFetching, setIsFetching ] = useState(false);
    const [ search, setSearch ] = useState("");

    useEffect(() => {
        const fetch = async () => {
            setIsFetching(true);
            try {
                const response = await getBancosList(patrimonio);
                setBancos(response.data?? []);
            } catch (error) {
                console.error("Error fetching bancos: ", error);
                setBancos([]);
            } finally {
                setIsFetching(false);
            }
        };
        fetch();
    }, [patrimonio]);

    const options = useMemo(() => 
        bancos.map((item) => ({
            label: `${item.cuenta} - ${item.descripcion}`,
            value: item.cuenta,
            cuentaBancaria: item.cuenta,
            nombreBanco: item.descripcion,
            parametro: item.parametro,
            codigo: item.codigo,
        })), [bancos]
    );

    const filtered = useMemo(() => {
        if (search.length < 2) return options;
        const term = search.toLowerCase();
        return options.filter((opt) => 
            opt.label.toLowerCase().includes(term) ||
            opt.cuentaBancaria.toLowerCase().includes(term)
        );
    }, [options, search]);

    return {
        bancoList: options,
        filteredBanco: filtered,
        searchBanco: search,
        handleSearchBanco: setSearch,
        isFetchingBancos: isFetching
    };
}