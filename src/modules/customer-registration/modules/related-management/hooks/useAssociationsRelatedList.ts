import { useQuery } from "@tanstack/react-query";
import { getAssociationsRelatedList } from "../services/related-management.service";
import { mapCatalogRelatedToFormat } from "../adapter/related-management.adapter";

export const useAssociationsRelatedList = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["associations-related"],
    queryFn: getAssociationsRelatedList,
    select: (data) => mapCatalogRelatedToFormat(data.data), 
  });

  return {
    associationsRelatedList: data,
    isFetchingAssociationsRelatedList: isLoading,
    errorAssociationsRelatedList: error,
  };
};