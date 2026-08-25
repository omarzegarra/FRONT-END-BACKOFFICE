import { formatDocumentReniec } from "@global/adapters/document-reniect.adapter";
import { useMutation } from "@tanstack/react-query";
import { getDocumentReniec } from "modules/customer-registration/services/services-customer-card.service";

export const useDocumentReniec = () => {
  const { mutateAsync: onDocumentReniec, isPending } = useMutation({
    mutationKey: ["document-reniec"],
    mutationFn: async (documentNumber: string) => {
      const response = await getDocumentReniec(documentNumber);
      const data = formatDocumentReniec(response.data);
      return data;
    },
  });

  return {
    onDocumentReniec,
    isFetchingDocumentReniec: isPending,
  };
};
