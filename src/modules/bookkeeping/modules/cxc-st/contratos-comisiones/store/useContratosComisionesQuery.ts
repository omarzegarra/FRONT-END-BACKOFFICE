
import { useQuery } from "@tanstack/react-query"
import { GetContratosComisionesParams, IContratosComisionesItem, IContratosComisionesReponse } from "../interface/contratos-comisiones.interface"
import { getContratosComisionesList } from "../service/contratos-comisiones.service"
import { BaseResponse } from "@global/global.interface"

export const useContratosComisionesQuery = (
    params: GetContratosComisionesParams
) => {
     return useQuery<BaseResponse<IContratosComisionesItem>, Error>({
        queryKey: ["get-contratos-comisiones", params],
        queryFn: async () => await getContratosComisionesList(params),
        placeholderData: (previousData) => previousData
    })
}