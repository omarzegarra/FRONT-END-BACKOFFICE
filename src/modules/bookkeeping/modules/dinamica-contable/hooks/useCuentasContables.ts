import { useEffect, useMemo, useState } from "react"
import { searchCuentasContables } from "../service/contabilidad.service";
import { GetCuentasContablesParams } from "../../plan-cuentas/interface/planCuentas.interface";

export const useCuentasContables = (params: GetCuentasContablesParams) => {
    const [ cuentasContables, setCuentasContables ] = useState<{ codigoCuenta: string; nombre: string; }[]>([]);
    const [ isFetching, setIsFetching ] = useState(false);
    const [ search, setSearch ] = useState("");

    const requestParams = useMemo<GetCuentasContablesParams>(() => ({
        ...params,
        q: search.length >= 2 ? search : params.q,
        page: "0",
        size: "100",
    }), [params, search]);

    useEffect(() => {
        if (search.length < 2) {
            setCuentasContables([]);
            return;
        }
        const fetch = async () => {
            setIsFetching(true);
            try {
                const response = await searchCuentasContables(requestParams);
                setCuentasContables(response.data.items?? []);
            } catch (error) {
                console.error("Error fetching cuentas contables: ", error);
                setCuentasContables([]);
            } finally {
                setIsFetching(false);
            }
        };
        fetch();
    }, [requestParams]);

    const options = useMemo(() =>
        cuentasContables.map((item) => ({
            label: `${item.codigoCuenta.replace(/\./g, '')} - ${item.nombre}`,
            value: String(item.codigoCuenta)
        })), [cuentasContables]
    );

    return {
        cuentaContableList: options,
        filteredCuentaContable: options,
        searchCuentaContable: search,
        handleSearchCuentaContable: setSearch,
        isFetchingCuentasContables: isFetching
    }
}