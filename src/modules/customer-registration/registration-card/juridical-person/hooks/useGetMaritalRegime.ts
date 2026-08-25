import { useQuery } from "@tanstack/react-query";
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter";
import { getListMaritalRegimen } from "modules/customer-registration/services/jurical-person.service";

export const useGetMaritalRegime = () => {
  const {
    data: listMaritalRegime,
    isFetching: isFetchingListMaritalRegime,
  } = useQuery({
    queryKey: ["list-marital-regime"],
    queryFn: async () => {
      const raw = await getListMaritalRegimen();
      const formatData = selectCatalogFormatData(raw.data);
      return selectCatalogAdapter(formatData);
    },
    initialData: [],
  });

  return {
    listMaritalRegime,
    isFetchingListMaritalRegime,
  };
};