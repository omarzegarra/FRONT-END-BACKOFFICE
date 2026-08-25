import { getPersonTypesRelatedList } from "../services/related-management.service";
import { mapCatalogRelatedToFormat } from "../adapter/related-management.adapter";
import { useQuery } from "@tanstack/react-query";

export const usePersonTypesRelatedList = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["person-types-related"],
    queryFn: getPersonTypesRelatedList,
    select: (response) =>
      mapCatalogRelatedToFormat(
        Array.isArray(response) ? response : response.data,
      ),
  });

  return {
    personTypesRelatedList: data,
    isFetchingPersonTypesRelatedList: isLoading,
    errorPersonTypesRelatedList: error,
  };
};
