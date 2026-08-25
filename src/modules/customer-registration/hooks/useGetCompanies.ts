import { useUserOptions } from "@global/hooks/useUserOptions";
import { useQuery } from "@tanstack/react-query";
import { getCustomerCompanies } from "../services/customer-registration.service";
import { fortmatCustomerCompanies } from "../adapter/customer-companies.adapter";

export const useGetCompanies = (companyCode?:string[]) => {
  const { moduleSelectedCode, optionSelectedCode, userCode } = useUserOptions();

  const {
    data: dataCustomerCompanies,
    isFetching: isFetchingCustomerCompanies,
  } = useQuery({
    queryKey: ["customerCompanies", { companyCode }],
    queryFn: async () => {
      const response = await getCustomerCompanies(
        userCode,
        moduleSelectedCode.toString(),
        optionSelectedCode.toString()
      );
      const data = fortmatCustomerCompanies(response.data, companyCode);
      return data;
    },
    initialData: [],
  });

  return {
    dataCustomerCompanies,
    isFetchingCustomerCompanies,
  };
};
