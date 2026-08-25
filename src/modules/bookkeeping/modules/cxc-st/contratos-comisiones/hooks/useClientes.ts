import { useEffect, useMemo, useState } from "react"
import { getClientesList } from "../service/contratos-comisiones.service";

export const useClientes = () => {

    const [ clientes, setClientes ] = useState<{ codigo: string, nombre: string, ruc: string}[]>([]);
    const [ isFetching, setIsFetching ] = useState(false);
    const [ search, setSearch ] = useState("");

    useEffect(() => {
        const fetch = async () => {
            setIsFetching(true);
            try {
                const response = await getClientesList();
                // setClientes(response.data?? []);
            } catch (error) {
                console.error("Error fetching clientes: ", error);
                setClientes([]);
            } finally {
                setIsFetching(false);
            }
        };
        fetch();
    }, []);

    const options = useMemo(() => 
    clientes.map((item) => ({
        label: `${ item.codigo }`,
        value: String(item.nombre)
    })), [clientes]);

    const filtered = useMemo(() => {
        if (search.length < 2) {
            options;
        }
        const term = search.toLowerCase();
        return options.filter((opt) => opt.label.toLowerCase().includes(term));
    }, [options, search]);

    return {
        clientesList: options,
        filteredCliente: filtered,
        searchClientes: search,
        handleSearchCliente: setSearch,
        isFetchingClientes: isFetching,
        rawClientes: clientes
    }

}