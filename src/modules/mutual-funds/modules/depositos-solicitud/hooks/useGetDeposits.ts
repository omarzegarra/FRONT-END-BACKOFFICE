import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { IMutualFundSubscription, IMutualFundSubscriptionDeposit, IMutualFundSubscriptionDetails, IMutualFundAmountCalc } from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { getInvestmentInfoFondoMutuo } from "modules/mutual-funds/services/mutual-funds.service";


export const useGetDeposits = () => {
  const { id: codRegistro } = useParams<{ id: string }>();
  const { data, isFetching: isFetchingInfo } = useQuery<IMutualFundSubscriptionDetails>({
    queryKey: ['getFMInvestmentInfo', { codRegistro }],
    queryFn: async () => {
        const raw = await getInvestmentInfoFondoMutuo(codRegistro);
        return raw.data;
    },
    enabled: !!codRegistro,
    initialData: {
      datos: {} as IMutualFundSubscription,
      depositos: [] as IMutualFundSubscriptionDeposit[],
      calculoImporte: {} as IMutualFundAmountCalc
    },
  });

  return {
    subDetails: data.datos,
    deposits: data.depositos,
    isFetchingInfo,
    calculoImporte: data.calculoImporte
  };
}
