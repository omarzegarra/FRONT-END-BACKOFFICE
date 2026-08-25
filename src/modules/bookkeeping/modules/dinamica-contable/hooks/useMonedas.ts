import { useEffect, useMemo, useState } from "react"
import { getMonedaList } from "../service/dinamica-contable.service";

export const useMonedas = () => {
    const [ monedas, setMonedas ] = useState<{ codigo: string; descripcion: string}[]>([]);
    const [ isFetching, setIsFetching ] = useState(false);
    
    useEffect(() => {
        const fetch = async () => {
            setIsFetching(true);
            try {
                const response = await getMonedaList();
                setMonedas(response.data?? []);
            } catch (error) {
                console.error("Error fetching monedas: ", error);
                setMonedas([]);
            } finally {
                setIsFetching(false);
            }
        };
        fetch();
    }, []);

    const options = useMemo(() => 
        monedas.map((item) => ({
            label: String(item.descripcion),
            value: String(item.codigo)
        })),
    [monedas]);

    return {
        monedasList: options,
        isFetchingMonedas: isFetching
    };
};