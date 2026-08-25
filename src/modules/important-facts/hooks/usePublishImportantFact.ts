import { useMutation, useQueryClient } from "@tanstack/react-query";
import { publishImportantFact } from "../services/important-facts.service";

export const usePublishImportantFact = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending, error } = useMutation({
    mutationFn: async (params: Parameters<typeof publishImportantFact>[0]) => {
      return publishImportantFact(params);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["important-facts-list"] });
    },
  });

  return {
    publishImportantFact: mutateAsync,
    isPublishingImportantFact: isPending,
    errorPublishImportantFact: error,
  };
};
