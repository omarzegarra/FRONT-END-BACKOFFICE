import { useMutation } from "@tanstack/react-query";
import { getDocumentCE } from "modules/customer-registration/services/customer-registration.service";

export const useDocumentCE = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationKey: ["document-ce"],
    mutationFn: async ({ id, date }: { id: string; date: string }) => {
      const response = await getDocumentCE(id, date);
      return response.data;
    },
  });

  return {
    onDocumentCE: mutateAsync,
    isFetchingDocumentCE: isPending,
  };
};
