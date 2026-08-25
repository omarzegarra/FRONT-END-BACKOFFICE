import { useLoaderStore } from "@global/store/loader/useLoader"
import { useMutation } from "@tanstack/react-query"
import { approveMasive } from "modules/values/services/operations.service"
import { MassiveValueBody } from "../schema/massiveValue.schema"
import { toast } from "react-toastify"
import { queryClient } from "@global/providers"

export const useMassiveValueMutation = (queryKey: "get-custody" | "data-values-massive" = "get-custody") => {
  
  const setLoader = useLoaderStore(state => state.setLoader);

  const { mutateAsync, isPending } = useMutation({
    mutationKey: ["massive-value"],
    mutationFn: (body:MassiveValueBody) => {
      setLoader(true);
      return approveMasive(body);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [queryKey] });
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    }
  });
  
  return {
    onMassiveValueMutation:mutateAsync,
    isPendingMassiveValue:isPending
  }
}
