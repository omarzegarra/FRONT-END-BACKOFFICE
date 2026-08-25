import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { deleteLetter } from "../services/letter.service";
import { queryClient } from "@global/providers";
import { toast } from "react-toastify";
import { IBodyDeleteLetterRequest } from "../modules/custody/interfaces/request/body-letters.request.interface";

export const useDeleteLetterMutation = () => {

  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync: deleteLetterMutation } = useMutation({
    mutationKey: ["deleteLetter"],
    mutationFn: (body: IBodyDeleteLetterRequest) => {
      setLoader(true);
      return deleteLetter(body);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["get-custody"],
      });

      toast.success("Carta eliminada correctamente");
    },
    onSettled: () => {
      setLoader(false);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return {
    deleteLetterMutation
  };
};
