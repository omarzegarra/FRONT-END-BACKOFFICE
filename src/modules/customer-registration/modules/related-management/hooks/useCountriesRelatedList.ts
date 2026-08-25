import { getCountriesRelatedList } from "../services/related-management.service";
import { mapCatalogRelatedToFormat } from "../adapter/related-management.adapter";
import { useQuery } from "@tanstack/react-query";

export const useCountriesRelatedList = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["countries-related"],
    queryFn: getCountriesRelatedList,
    select: (data) => mapCatalogRelatedToFormat(data.data), 
  });

  return {
    countriesRelatedList: data,
    isFetchingCountriesRelatedList: isLoading,
    errorCountriesRelatedList: error,
  };
};