import { useMutation } from "@tanstack/react-query";
import { descargarImagenDeposito } from "../services/transferencias.service";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";

export const useDescargarImagenDeposito = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);

  const mutation = useMutation({
    mutationKey: ["descargarImagenDeposito"],
    mutationFn: async (idTransaccion: number) => {
      setLoader(true);
      return await descargarImagenDeposito(idTransaccion);
    },
    onError: (error: any) => {
      toast.error(error?.message || "Error al descargar la imagen");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return mutation;
};
