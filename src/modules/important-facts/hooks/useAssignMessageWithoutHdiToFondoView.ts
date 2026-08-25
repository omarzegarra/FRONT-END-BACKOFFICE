import { useMutation } from "@tanstack/react-query";
import { assignMessageWithoutHdiToFondoView } from "../services/important-facts.service";

export const useAssignMessageWithoutHdiToFondoView = () => {
  const { mutateAsync, isPending, error } = useMutation({
    mutationFn: async (params: { fondos: string[]; period: string }) => {
      return assignMessageWithoutHdiToFondoView(params);
    },
  });

  return {
    assignMessageWithoutHdiToFondoView: mutateAsync,
    isAssigningMessage: isPending,
    errorAssigningMessage: error,
  };
};
