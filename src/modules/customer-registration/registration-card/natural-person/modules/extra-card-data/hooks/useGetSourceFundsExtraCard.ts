import { useQuery } from "@tanstack/react-query";
import {
  selectCatalogAdapter,
  selectCatalogFormatData,
  selectCatalogProfileFormatData,
} from "modules/customer-registration/adapter/customer-registration.adapter";
import {
  getTypeOperation,
  getTypeRixProfile,
} from "modules/customer-registration/services/customer-registration.service";

export const useGetSourceFundsExtraCard = () => {
  const { data: typeOperationData = [], isFetching: isFetchingTypeOperation } =
    useQuery({
      queryKey: ["type-operation"],
      queryFn: async () => {
        const data = await getTypeOperation();
        const formatData = selectCatalogFormatData(data.data);
        return selectCatalogAdapter(formatData);
      },
    });

  const { data: rixProfileData = [], isFetching: isFetchingRixProfile } =
    useQuery({
      queryKey: ["rix-profile"],
      queryFn: async () => {
        const data = await getTypeRixProfile();
        const formatData = selectCatalogProfileFormatData(data.data);
        return selectCatalogAdapter(formatData);
      },
    });

  return {
    typeOperationData,
    isFetchingTypeOperation,
    rixProfileData,
    isFetchingRixProfile,
  };
};
