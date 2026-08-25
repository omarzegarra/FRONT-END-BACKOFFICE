import { useStoresNaturalSteps } from "modules/customer-registration/hooks/useStoresNaturalSteps";
import { INaturalDataFormat } from "modules/customer-registration/interface/response/format-natural-data-response.interface";

export const useGetLastStepsPooled = () => {

  const naturalSteps = useStoresNaturalSteps();

  const getLastStepsPooled = (data: INaturalDataFormat) => {
    // naturalSteps.setProxyData(data.stepLinkageData.proxyData);
    naturalSteps.setCompletedProxyData(data.stepLinkageData.completed);
    naturalSteps.setBankData(data.stepBankData.bankData);
    naturalSteps.setCompletedBankData(data.stepBankData.completed);
    naturalSteps.setInvestorProfile(data.stepInvestorProfile.investorProfileData);
    naturalSteps.setCompletedInvestorProfile(data.stepInvestorProfile.completed);
    naturalSteps.setCompletedSourceOfFoundsData(data.stepSourceOfFunds.completed);
    naturalSteps.setSourceOfFoundsData(data.stepSourceOfFunds.sourceOfFundsData);
  };

  return {
    getLastStepsPooled
  };
};
