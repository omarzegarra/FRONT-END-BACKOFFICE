import { useMutation, useQueryClient } from "@tanstack/react-query";
import { approveImportantFact } from "../services/important-facts.service";
import { IApproveImportantFactRequest, IApproveImportantFactResponse } from "../interfaces/important-facts.interface";

export const useApproveImportantFact = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending, error } = useMutation({
    mutationFn: async (params: IApproveImportantFactRequest): Promise<IApproveImportantFactResponse | null> => {
      return approveImportantFact(params);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["important-facts-list"] });
    },
  });

  return {
    approveImportantFact: mutateAsync,
    isApprovingImportantFact: isPending,
    errorApprovingImportantFact: error,
  };
};
