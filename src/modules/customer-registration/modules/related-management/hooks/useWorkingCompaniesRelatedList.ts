import { useQuery } from "@tanstack/react-query";
import { getEmpresasLaboralesCatalogo } from "../services/related-management.service";
import { mapCatalogRelatedToFormat } from "../adapter/related-management.adapter";

export const useWorkingCompaniesRelatedList = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["working-companies-catalog"],
    queryFn: getEmpresasLaboralesCatalogo,
    select: (data) => mapCatalogRelatedToFormat(data.data),
  });

  return {
    workingCompaniesList: data ?? [],
    isFetchingWorkingCompaniesList: isLoading,
    errorWorkingCompaniesList: error,
  };
};
