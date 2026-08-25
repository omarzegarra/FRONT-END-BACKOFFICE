import { formatSelectAdapter } from "@global/adapters/format-select.adapter";
import { useQuery } from "@tanstack/react-query";
import { getListDocumentTypesPep } from "modules/customer-registration/services/jurical-person.service";

export const useGetListDocumentTypesPep = () => {
    const {data: documentTypesPep, isFetching: isFetchingDocumentTypes} = useQuery({
        queryKey: ['document-types-pep'],
        queryFn: async () => {
            const raw = await getListDocumentTypesPep();
            return formatSelectAdapter(raw.data);
        }
    })

  return {
    documentTypesPep,
    isFetchingDocumentTypes
  }
}