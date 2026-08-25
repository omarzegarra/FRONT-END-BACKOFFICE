import { BaseResponse } from "@global/global.interface"
import { useQuery } from "@tanstack/react-query"
import { GetPlanCuentasParams, IPlanCuentasResponse } from "../interface/planCuentas.interface";
import { getPlanCuentasList } from "../service/plan-cuentas.service";

export const usePlanCuentasQuery = (
    params: GetPlanCuentasParams
) => {
    return useQuery<BaseResponse<IPlanCuentasResponse>, Error>({
        queryKey: ["get-plan-cuentas", params],
        queryFn: async () => await getPlanCuentasList(params),
        // placeholderData: (previousData) => previousData,
        enabled: Boolean(params.patrimonio)
    });
};