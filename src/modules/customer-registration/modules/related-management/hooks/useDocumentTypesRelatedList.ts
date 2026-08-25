import { getDocumentTypesRelatedList } from "../services/related-management.service";
import { mapCatalogRelatedToFormat } from "../adapter/related-management.adapter";
import { useQuery } from "@tanstack/react-query";

export const useDocumentTypesRelatedList = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["document-types-related"],
    queryFn: getDocumentTypesRelatedList,
    select: (data) => mapCatalogRelatedToFormat(data.data),
  });

  return {
    documentTypesRelatedList: data,
    isFetchingDocumentTypesRelatedList: isLoading,
    errorDocumentTypesRelatedList: error,
  };
};