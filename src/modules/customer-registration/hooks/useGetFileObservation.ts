import { useMutation } from "@tanstack/react-query";
import { getFileObservation } from "../services/services-customer-card.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";

export const useGetFileObservation = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync: onGetFileObservation } = useMutation({
    mutationKey: ["get-file-observation"],
    mutationFn: async (idFile: string) => {
      setLoader(true);
      const response = await getFileObservation(idFile);
      return response;
    },
    onSuccess: (data) => {},
    onError: (error) => {
      toast.error(error.message || "Error al descargar el archivo");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    onGetFileObservation,
  };
};
