import { CompanyType } from "@global/constants/enums";
import { useQuery } from "@tanstack/react-query";
import { formatGetInvestorProfilesQuestions } from "modules/customer-registration/adapter/customer-registration.adapter";
import { getInvestorProfileQuestions } from "modules/customer-registration/services/customer-registration.service";

export const useQuestionOptionsInvestorProfile = (
  typeAccount: string,
) => {
  const { data: dataInvestoProfile, isFetching: isFetchingInvestorProfile } =
    useQuery({
      queryKey: ["get-investor-profiles"],
      queryFn: async () => {
        const response = await getInvestorProfileQuestions(typeAccount);
        const data = formatGetInvestorProfilesQuestions(response.data);
        return data;
      },
      initialData: [],
    });

  return {
    dataInvestoProfile,
    isFetchingInvestorProfile,
  };
};
