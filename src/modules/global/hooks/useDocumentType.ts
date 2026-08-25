import { formatDocumentType } from "@global/adapters/document.adapter";
import { useQuery } from "@tanstack/react-query";
import { getDocumentsType } from "modules/customer-registration/services/services-customer-card.service";

export const useDocumentType = (documentFilter?:string) => {
  const { data: dataDocuments = [], isFetching: isPendingDocuments } = useQuery({
    queryKey: ["document-type"],
    queryFn: async () => {
      const response = await getDocumentsType();
      const data = formatDocumentType(response.data, documentFilter);
      return data;
    },
  });

  return {
    dataDocuments,
    isPendingDocuments,
  };
};
