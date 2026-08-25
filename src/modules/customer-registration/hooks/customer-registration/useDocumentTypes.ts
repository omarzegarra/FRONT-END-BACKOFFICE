import { useQuery } from "@tanstack/react-query";
import {
  selectCatalogAdapter,
  selectCatalogFormatData,
} from "modules/customer-registration/adapter/customer-registration.adapter";
import { getDocumentTypes } from "modules/customer-registration/services/customer-registration.service";

export const useDocumentTypes = (documentFilter?: string[]) => {
  const { data: dataDocumentTypes = [], isFetching: isFetchingDocumentTypes } =
    useQuery({
      queryKey: ["documentTypes-catalog"],
      queryFn: async () => {
        const response = await getDocumentTypes();
        const data = selectCatalogFormatData(response.data, documentFilter);
        return selectCatalogAdapter(data);
      },
    });

  return {
    dataDocumentTypes,
    isFetchingDocumentTypes,
  };
};
