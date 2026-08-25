import { useQuery } from "@tanstack/react-query"
import { BaseResponse } from "@global/global.interface";
import { GetMovimientosContablesParams, IMovimientosContablesResponse } from "../interface/movimientosContables.interface";
import { getMovimientosContablesList } from "../service/movimientos-contables.service";

export const useMovimientosContablesQuery = (
    params: GetMovimientosContablesParams
) => {
    return useQuery<BaseResponse<IMovimientosContablesResponse>, Error>({
        queryKey: ["get-movimientos-contables", params],
        queryFn: async () => await getMovimientosContablesList(params),
        enabled: Boolean(params.patrimonio),
        placeholderData: (previousData) => previousData
    });
}