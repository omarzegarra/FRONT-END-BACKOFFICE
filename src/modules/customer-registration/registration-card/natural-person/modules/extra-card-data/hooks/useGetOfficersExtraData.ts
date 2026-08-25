import { useQuery } from "@tanstack/react-query";
import { formatGetListAuthorized } from "modules/customer-registration/adapter/customer-registration.adapter";
import { getListAuthorized } from "modules/customer-registration/services/customer-registration.service";

export const useGetOfficersExtraData = (company: string) => {
  const { data: dataOffices, isFetching: isFetchingOfficers } = useQuery({
    queryKey: ["officersExtraData", company],
    queryFn: async () => {
      const response = await getListAuthorized(company);
      const data = formatGetListAuthorized(response.data);
      return data;
    },
    initialData: [],
  });

  return { dataOffices, isFetchingOfficers };
};
