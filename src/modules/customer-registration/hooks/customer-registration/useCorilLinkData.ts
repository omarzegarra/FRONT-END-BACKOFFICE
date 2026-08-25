import { useQuery } from "@tanstack/react-query";
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter";
import { getCorilLinkByCompany } from "modules/customer-registration/services/customer-registration.service";

export const useCorilLinkData = (company: string) => {
  return useQuery({
    queryKey: ["coril-link-data", company],
    queryFn: async () => {
      const raw = await getCorilLinkByCompany(company);
      const formatted = selectCatalogFormatData(raw.data);
      return selectCatalogAdapter(formatted);
    },
    enabled: !!company, // evita llamar si no hay empresa
  });
};