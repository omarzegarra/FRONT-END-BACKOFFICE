import { useEffect, useMemo, useState } from "react"
import { getParametrosContablesList } from "../service/parametro-contable.service";

export const useParametrosContables = (patrimonio: string) => {

    const [ parametros, setParametros ] = useState<{ codigo: string, descripcion: string }[]>([]);
    const [ isFetching, setIsFetching ] = useState(false);

    useEffect(() => {
        const fetch = async () => {
            setIsFetching(true);
            try {
                const response = await getParametrosContablesList(patrimonio);
                setParametros(response.data?? []);
            } catch (error) {
                console.error("Error fetching parametros contables: ", error);
                setParametros([]);
            } finally {
                setIsFetching(false);
            }
        };
        fetch();
    }, [patrimonio]);

    const options = useMemo(() =>
          parametros.map((item) => ({
              label: `${item.codigo}`,
              value: String(item.codigo)
          })), [parametros]
      );

    return {
        parametrosList: options,
        isFetchingParametros: isFetching
    }

}