import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteImportantFact } from "../services/important-facts.service";
import { IDeleteImportantFactRequest, IDeleteImportantFactResponse } from "../interfaces/important-facts.interface";

export const useDeleteImportantFact = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending, error } = useMutation({
    mutationFn: async (params: IDeleteImportantFactRequest): Promise<IDeleteImportantFactResponse | null> => {
      return deleteImportantFact(params);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["important-facts-list"] });
    },
  });

  return {
    deleteImportantFact: mutateAsync,
    isDeletingImportantFact: isPending,
    errorDeletingImportantFact: error,
  };
};
