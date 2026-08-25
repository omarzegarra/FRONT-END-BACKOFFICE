import { getRelatedTypesList } from "../services/related-management.service";
import { mapCatalogRelatedToFormat } from "../adapter/related-management.adapter";
import { useQuery } from "@tanstack/react-query";

export const useRelatedTypesList = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["related-types"],
    queryFn: getRelatedTypesList,
    select: (data) => mapCatalogRelatedToFormat(data.data), 
  });

  return {
    relatedTypesList: data,
    isFetchingRelatedTypesList: isLoading,
    errorRelatedTypesList: error,
  };
};
