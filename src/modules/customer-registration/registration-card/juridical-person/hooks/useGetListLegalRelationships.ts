import { useQuery } from "@tanstack/react-query";
import {
  selectCatalogAdapter,
  selectCatalogFormatData,
} from "modules/customer-registration/adapter/customer-registration.adapter";
import { getListLegalRelationships } from "modules/customer-registration/services/jurical-person.service";

export const useGetListLegalRelationships = () => {
  const {
    data: listLegalRelationships,
    isFetching: isFetchingListLegalRelationships,
  } = useQuery({
    queryKey: ["list-legal-relationships"],
    queryFn: async () => {
      const raw = await getListLegalRelationships();
      const formatData = selectCatalogFormatData(raw.data);
      return selectCatalogAdapter(formatData);
    },
    initialData: [],
  });

  return {
    listLegalRelationships,
    isFetchingListLegalRelationships,
  };
};
