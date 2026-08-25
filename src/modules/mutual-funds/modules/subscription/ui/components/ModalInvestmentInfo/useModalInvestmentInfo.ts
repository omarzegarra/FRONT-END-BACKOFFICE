import { useQuery } from "@tanstack/react-query";
import { useFMSubscriptionContext } from "../../../provider/FMSubscriptionFundProvider";
import {
  IMutualFundAmountCalc,
  IMutualFundSubscription,
  IMutualFundSubscriptionDeposit,
  IMutualFundSubscriptionDetails,
} from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { getInvestmentInfoFondoMutuo } from "modules/mutual-funds/services/mutual-funds.service";

export const useModalInvestmentInfo = () => {
  const { investmentRequest } = useFMSubscriptionContext();
  
	const { data, isFetching: isFetchingInfo } = useQuery<IMutualFundSubscriptionDetails>({
		queryKey: ['getInvestmentInfo', {codRegistro: investmentRequest.codRegistro}],
		queryFn: async () => {
      const raw = await getInvestmentInfoFondoMutuo(investmentRequest.codRegistro);
      return raw.data;
    },
		enabled: (investmentRequest && !!investmentRequest.codRegistro),
		initialData: {
      datos: {} as IMutualFundSubscription,
      depositos: [] as IMutualFundSubscriptionDeposit[],
      calculoImporte: {} as IMutualFundAmountCalc,
    },
	});

	 return {
    subDetails: data.datos,
    deposits: data.depositos,
    isFetchingInfo,
  };
}
