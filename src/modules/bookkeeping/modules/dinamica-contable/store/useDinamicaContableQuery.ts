import { BaseResponse } from "@global/global.interface"
import { useQuery } from "@tanstack/react-query"
import { GetDinamicaContableConfiguracionParams, IDinamicaContableConfiguracionResponse } from "../interface/dinamica-contable.interface"
import { getDinamicaContableConfiguracion } from "../service/dinamica-contable.service";

export const useDinamicaContableQuery = (
    params: GetDinamicaContableConfiguracionParams
) => {
    const isLocalTransaccion = String(params.transacciones ?? "").includes("|local|");
    return useQuery<BaseResponse<IDinamicaContableConfiguracionResponse>, Error>({
        queryKey: ["get-dinamica-contable-configuracion", params],
        queryFn: async () => await getDinamicaContableConfiguracion(params),
        enabled: Boolean(params.patrimonio) && !isLocalTransaccion,
    });
};