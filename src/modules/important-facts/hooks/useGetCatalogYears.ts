import { useQuery } from "@tanstack/react-query";
import { getYears } from "../services/important-facts.service";
import { getYearsList, mapCatalogItem } from "../adapter/important-facts.adapter";
import { ICatalogItem } from "../interfaces/important-facts.interface";

export const useGetCatalogYears = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["important-facts-catalog-years"],
    queryFn: async () => {
      const response = await getYears();
      return getYearsList(response);
    },
    initialData: [] as ICatalogItem[],
  });

  return {
    yearsList: data,
    isLoadingYears: isLoading,
    errorYears: error,
  };
};
