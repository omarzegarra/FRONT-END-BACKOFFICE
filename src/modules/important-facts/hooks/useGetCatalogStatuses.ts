import { useQuery } from "@tanstack/react-query";
import { getStatuses } from "../services/important-facts.service";
import { getStatusesList, mapCatalogItem } from "../adapter/important-facts.adapter";
import { ICatalogItem } from "../interfaces/important-facts.interface";

export const useGetCatalogStatuses = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["important-facts-catalog-statuses"],
    queryFn: async () => {
      const response = await getStatuses();
      return getStatusesList(response);
    },
    initialData: [] as ICatalogItem[],
  });

  return {
    statusesList: data,
    isLoadingStatuses: isLoading,
    errorStatuses: error,
  };
};
