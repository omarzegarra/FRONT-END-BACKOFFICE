import { formatDateDDMMYYYY } from "@global/utils/formatDate";
import { FilterSubscriptionSchema } from "../schema/subscription-request.schema";
import { IPublicFundSubscription, IPublicFundSubscriptionFormat } from "modules/public-funds/interfaces/public-funds.interface";


export const formatSchemaToFilterBody = (data: FilterSubscriptionSchema) => {
  return {
    fondo: data.investmentFund,
    participe: data.participant,
    fechaReg: data.registerDate,
    estado: data.status,
    fechaInv: data.investmentDate,
  };
};


export const formatPublicFundSubscriptionAdapter = (data: IPublicFundSubscription[]) : IPublicFundSubscriptionFormat[] => {
  return data.map(v => (
    {
      ...v,
      fechaInversion: formatDateDDMMYYYY(v.fechaInversion),
    }
  ));
}