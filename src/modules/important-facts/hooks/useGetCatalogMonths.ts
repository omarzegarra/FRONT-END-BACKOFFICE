import { useQuery } from "@tanstack/react-query";
import { getMonths } from "../services/important-facts.service";
import { formatMonthCatalogList } from "../adapter/important-facts.adapter";
import { ICatalogItem } from "../interfaces/important-facts.interface";

export const useGetCatalogMonths = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["important-facts-catalog-months"],
    queryFn: async () => {
      const response = await getMonths();
      return formatMonthCatalogList(response?.data ?? []);
    },
    initialData: [] as ICatalogItem[],
  });

  return {
    monthsList: data,
    isLoadingMonths: isLoading,
    errorMonths: error,
  };
};
