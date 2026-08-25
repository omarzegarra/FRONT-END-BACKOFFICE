import { useQuery } from "@tanstack/react-query";
import { GetCuentasMaestrasParams, ICuentaMaestraResponse } from "../interface/plan-contable-maestro.interface";
import { getCuentasMaestrasList } from "../service/plan-contable-maestro.service";
import { BaseResponse } from "@global/global.interface";

export const useCuentasMaestrasQuery = (
  params: GetCuentasMaestrasParams
) => {
  return useQuery<BaseResponse<ICuentaMaestraResponse>, Error>({
    queryKey: ["get-cuentas-maestras", params],
    queryFn: async () => await getCuentasMaestrasList(params),
    placeholderData: (previousData) => previousData,
  });
};