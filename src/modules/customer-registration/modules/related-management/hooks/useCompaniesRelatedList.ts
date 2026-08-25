import { useQuery } from "@tanstack/react-query";
import { mapCatalogRelatedToFormat } from "../adapter/related-management.adapter";
import { getCompaniesRelatedList } from "../services/related-management.service";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";

export const useCompaniesRelatedList = () => {
  const codUsuario = +useAuthStore((state) => state.code);
  const codModulo = useNavigationStore((state) => state.moduleSelected?.code);
  const codOpcion = useNavigationStore((state) => state.optionsSelected[0]?.code);

  const { data, isLoading, error } = useQuery({
    queryKey: ["companies-related", { codUsuario, codModulo, codOpcion }],
    queryFn: () => getCompaniesRelatedList({ codUsuario, codModulo, codOpcion }),
    enabled: !!codUsuario && !!codModulo && !!codOpcion,
    select: (data) => mapCatalogRelatedToFormat(data.data),
  });

  return {
    companiesRelatedList: data,
    isFetchingCompaniesRelatedList: isLoading,
    errorCompaniesRelatedList: error,
  };
}