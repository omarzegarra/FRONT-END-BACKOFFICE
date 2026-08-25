import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { IPlacementType, IPublicFundAmountCalc, IPublicFundSubscription, IPublicFundSubscriptionDeposit, IPublicFundSubscriptionDetails } from "../../../interfaces/public-funds.interface";
import { PLACEMENT_TYPE } from "modules/public-funds/const";
import { getInvestmentInfoColPropio, getInvestmentInfoColTercero } from "modules/public-funds/services/public-funds.service";

interface Props {
  placementType: IPlacementType | null;
}

export const useGetDeposits = ({ placementType }: Props) => {
  const { id: codRegistro } = useParams<{ id: string }>();
  const { data, isFetching: isFetchingInfo } = useQuery<IPublicFundSubscriptionDetails>({
    queryKey: ['getInvestmentInfo', { codRegistro }],
    queryFn: async () => {
      if (placementType == PLACEMENT_TYPE.propio) {
        const raw = await getInvestmentInfoColPropio(codRegistro);
        return raw.data;
      } else {
        const raw = await getInvestmentInfoColTercero(codRegistro);
        return raw.data;
      }
    },
    enabled: !!codRegistro && !!placementType,
    initialData: {
      datos: {} as IPublicFundSubscription,
      depositos: [] as IPublicFundSubscriptionDeposit[],
      calculoImporte: {} as IPublicFundAmountCalc
    },
  });

  return {
    subDetails: data.datos,
    deposits: data.depositos,
    calculoImporte: data.calculoImporte,
    isFetchingInfo,
  };
}
