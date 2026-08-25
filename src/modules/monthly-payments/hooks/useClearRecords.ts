import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { limpiarRegistrosService } from "../service/monthly-payments.service";

export const useClearRecords = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync, isPending } = useMutation({
    mutationKey: ["limpiar-registros"],
    mutationFn: async () => {
      setLoader(true);
      const response = await limpiarRegistrosService();
      return response.data?.cantidad_eliminada ?? 0;
    },
    onError: () => {
      toast.error("No se pudieron eliminar los registros.");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    clearRecords: mutateAsync, // devuelve la cantidad eliminada
    isClearing: isPending,
  };
};
