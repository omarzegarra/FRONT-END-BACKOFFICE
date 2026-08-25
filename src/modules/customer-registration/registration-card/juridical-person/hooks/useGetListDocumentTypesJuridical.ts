import { formatSelectAdapter } from "@global/adapters/format-select.adapter";
import { useQuery } from "@tanstack/react-query"
import { getListDocumentTypesJuridical } from "modules/customer-registration/services/jurical-person.service";

export const useGetListDocumentTypesJuridical = () => {
    const {data: documentTypesJuridical, isFetching: isFetchingDocumentTypes} = useQuery({
        queryKey: ['document-types-juridical'],
        queryFn: async () => {
            const raw = await getListDocumentTypesJuridical();
            return formatSelectAdapter(raw.data);
        }
    })

  return {
    documentTypesJuridical,
    isFetchingDocumentTypes
  }
}
