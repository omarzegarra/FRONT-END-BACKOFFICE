import { useQuery } from "@tanstack/react-query";
import { getChargesRelatedList } from "../services/related-management.service";
import { mapCatalogRelatedToFormat } from "../adapter/related-management.adapter";

export const useChargesRelatedList = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["charges-related"],
    queryFn: getChargesRelatedList,
    select: (data) => mapCatalogRelatedToFormat(data.data), 
  });

  return {
    chargesRelatedList: data,
    isFetchingChargesRelatedList: isLoading,
    errorChargesRelatedList: error,
  };
};
