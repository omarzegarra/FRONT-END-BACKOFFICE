import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { resolveApproval } from "../services/approval-management.service";
import { IResolveApprovalBody } from "../interfaces/approval-management.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";

export const useResolveApproval = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutate: resolve, isPending } = useMutation({
    mutationFn: (body: IResolveApprovalBody) => resolveApproval(body),
    onMutate: () => setLoader(true),
    onSuccess: (data, variables) => {
      if (data.status === "ERROR" || data.status === "FAILURE") {
        toast.error(data.message);
        return;
      }

      const { procesados, omitidosSegregacion } = data.data ?? {};
      if (omitidosSegregacion > 0) {
        toast.warning(
          `${omitidosSegregacion} registro(s) no se procesaron porque tú mismo los solicitaste.`,
        );
      }
      if (procesados > 0) {
        toast.success(
          variables.accion === "RECHAZAR"
            ? `${procesados} registro(s) rechazados correctamente.`
            : `${procesados} registro(s) aprobados correctamente.`,
        );
      }

      queryClient.invalidateQueries({ queryKey: ["approval-pending-individual"] });
      queryClient.invalidateQueries({ queryKey: ["approval-pending-eliminacion"] });
      queryClient.invalidateQueries({ queryKey: ["approval-pending-lotes"] });
      queryClient.invalidateQueries({ queryKey: ["approval-lote-detail"] });
      queryClient.invalidateQueries({ queryKey: ["related-list"] });

      onSuccessCallback?.();
    },
    onError: () => {
      toast.error("Ocurrió un error al resolver la solicitud.");
    },
    onSettled: () => setLoader(false),
  });

  return { resolve, isPending };
};
