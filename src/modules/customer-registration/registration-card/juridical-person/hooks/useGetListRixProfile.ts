import { useQuery } from "@tanstack/react-query";
import {
  selectCatalogAdapter,
  selectCatalogProfileFormatData,
} from "modules/customer-registration/adapter/customer-registration.adapter";
import { getTypeRixProfilePJ } from "modules/customer-registration/services/customer-registration.service";

export const useGetListRixProfile = () => {
  const { data: listRixProfile, isFetching: isFetchingListRixProfile } =
    useQuery({
      queryKey: ["getTypeRixProfilePJ"],
      queryFn: async () => {
        const response = await getTypeRixProfilePJ();
        const formatData = selectCatalogProfileFormatData(response.data);
        return selectCatalogAdapter(formatData);
      },
      initialData: [],
    });

  return {
    listRixProfile,
    isFetchingListRixProfile,
  };
};
