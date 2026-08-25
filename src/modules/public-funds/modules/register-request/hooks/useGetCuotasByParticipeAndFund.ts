import { useQuery } from "@tanstack/react-query"
import { getCuotasByParticipantAndFund } from "../services/register-request.service";

interface IGetCuotasByParticipantAndFundRequest {
    participantCode: string;
    investmentFundCode: string;
    hasExtraInvestment: boolean;
}

export const useGetCuotasByParticipeAndFund = ({participantCode, investmentFundCode, hasExtraInvestment} : IGetCuotasByParticipantAndFundRequest) => {
    const {data: invest, isFetching: isFetchingInvest} = useQuery({
      queryKey: ["getQuotaByParticipeAndFund", participantCode, investmentFundCode, hasExtraInvestment],
      queryFn: async () => {
        const raw = await getCuotasByParticipantAndFund(participantCode, investmentFundCode);
        return {
            investmentQuotas: raw.data.data
        }
    },
      enabled: !!hasExtraInvestment && !!participantCode && !!investmentFundCode,
    });
  return {
    invest, 
    isFetchingInvest
  }
}
