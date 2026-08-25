import { useMutation, useQueryClient } from "@tanstack/react-query";
import { saveImportantFacts } from "../services/important-facts.service";
import { ISaveImportantFactsRequest, ISaveImportantFactsResponse } from "../interfaces/important-facts.interface";

export const useSaveImportantFacts = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending, error } = useMutation({
    mutationFn: async (params: ISaveImportantFactsRequest): Promise<ISaveImportantFactsResponse | null> => {
      return saveImportantFacts(params);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["important-facts-list"] });
    },
  });

  return {
    saveImportantFacts: mutateAsync,
    isSavingImportantFacts: isPending,
    errorSavingImportantFacts: error,
  };
};
