import { useMutation } from "@tanstack/react-query";
import { deleteTypePatrimony } from "../services/active-type.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { queryClient } from "@global/providers";
import { toast } from "react-toastify";

export const useDeleteTypePatrimonies = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync: onDeleteTypePatrimony } = useMutation({
    mutationKey: ["deleteTypePatrimonies"],
    mutationFn: async (id: string) => {
      setLoader(true);
      return await deleteTypePatrimony(id);
    },
    onSuccess: (response) => {
      toast.success(
        response.message || "Tipo de patrimonio eliminado correctamente"
      );
      queryClient.invalidateQueries({
        queryKey: ["typePatrimonies"],
      });
    },
    onError: (error) => {
      toast.error(error.message || "Error al eliminar el tipo de patrimonio");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    onDeleteTypePatrimony,
  };
};
