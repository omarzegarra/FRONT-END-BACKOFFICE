import { useEffect, useMemo, useState } from "react"
import { IZonasItem } from "../interface/planCuentas.interface"
import { getZonasList } from "../service/plan-cuentas.service";

export const useZona = (patrimonio: string) => {

    const [ zonas, setZonas ] = useState<IZonasItem[]>([]);
    const [ isFetching, setIsFetching ] = useState(false);

    useEffect(() => {
        if (!patrimonio) {
            setZonas([]);
            setIsFetching(false);
            return;
        }
        const fetch = async () => {
            setIsFetching(true);
            try {
                const response = await getZonasList(patrimonio);
                setZonas(response.data?? []);
            } catch (error) {
                console.error("Error fetching zonas: ", error);
                setZonas([]);
            } finally {
                setIsFetching(false);
            }
        };
        fetch();
    }, [patrimonio]);

    const options = useMemo(() => 
        zonas.map((item) => ({
            label: `${item.zona}`,
            value: String(item.zona)
        })), [zonas]
    );

    return {
        zonasList: options,
        isFetchingZonas: isFetching
    }

}