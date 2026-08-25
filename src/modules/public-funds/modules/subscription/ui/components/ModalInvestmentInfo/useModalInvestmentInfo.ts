import { useQuery } from "@tanstack/react-query";
import { useSubscriptionContext } from "../../../provider/SubscriptionFundProvider";
import { IPublicFundAmountCalc, IPublicFundSubscription, IPublicFundSubscriptionDeposit, IPublicFundSubscriptionDetails } from "modules/public-funds/interfaces/public-funds.interface";
import { PLACEMENT_TYPE } from "modules/public-funds/const";
import { getInvestmentInfoColPropio, getInvestmentInfoColTercero } from "modules/public-funds/services/public-funds.service";

export const useModalInvestmentInfo = () => {
  const { investmentRequest, placementType } = useSubscriptionContext();
  
	const { data, isFetching: isFetchingInfo } = useQuery<IPublicFundSubscriptionDetails>({
		queryKey: ['getInvestmentInfo', {codRegistro: investmentRequest.codRegistro, placementType}],
		queryFn: async () => {
      if(placementType == PLACEMENT_TYPE.propio) {
        const raw = await getInvestmentInfoColPropio(investmentRequest.codRegistro);
        return raw.data;
      } else {
        const raw = await getInvestmentInfoColTercero(investmentRequest.codRegistro);
        return raw.data;
      }
    },
		enabled: (placementType && investmentRequest && !!investmentRequest.codRegistro),
		initialData:  { datos: {} as IPublicFundSubscription, depositos: [] as IPublicFundSubscriptionDeposit[], calculoImporte: {} as IPublicFundAmountCalc},
	});

	 return {
    subDetails: data.datos,
    deposits: data.depositos,
    importe: data.calculoImporte,
    isFetchingInfo,
  };
}
