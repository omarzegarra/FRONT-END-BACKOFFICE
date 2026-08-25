import { getRelationsRelatedList } from "../services/related-management.service";
import { mapCatalogRelatedToFormat } from "../adapter/related-management.adapter";
import { useQuery } from "@tanstack/react-query";

export const useRelationsRelatedList = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["relations-related"],
    queryFn: getRelationsRelatedList,
    select: (data) => mapCatalogRelatedToFormat(data.data),
  });

  return {
    relationsRelatedList: data,
    isFetchingRelationsRelatedList: isLoading,
    errorRelationsRelatedList: error,
  };
};