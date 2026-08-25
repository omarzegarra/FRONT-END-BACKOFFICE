import { useQuery } from "@tanstack/react-query"
import { getValueQuota } from "../services/register-request.service";
import { getAvailableQuotas } from "../../subscription/services/subscription.service";

interface IGetAvailableQuotasRequest {
    investmentDate: string;
    investmentFundCode: string;
}

export const useGetQuotaExtraInfo = ({investmentDate, investmentFundCode} : IGetAvailableQuotasRequest) => {
    const {data: quotaInfo, isFetching: isFetchingInfoQuota} = useQuery({
      queryKey: ["getQuotaExtranInfo", investmentFundCode, investmentDate],
      queryFn: async () => {
        const data1 = await getAvailableQuotas(investmentFundCode, investmentDate);
        const data2 = await getValueQuota(investmentFundCode, investmentDate);
        return {
            cuotasDisponibles: data1.data.cuotasDisponibles,
            valorCuota: data2.data.valorCuota,
            tipoOperacion: data2.data.tipoOperacion
        }
    },
      enabled: !!investmentDate && !!investmentFundCode,
    });
  return {
    quotaInfo, 
    isFetchingInfoQuota
  }
}
