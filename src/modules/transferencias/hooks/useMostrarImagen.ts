import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { obtenerImagenDeposito } from "../services/transferencias.service";
import { toast } from "react-toastify";

export const useMostrarImagenDeposito = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);

  return useMutation({
    mutationKey: ["mostrarImagenDeposito"],
    mutationFn: async (idTransaccion: number) => {
      setLoader(true);
      return await obtenerImagenDeposito(idTransaccion);
    },
    onError: (error: any) => {
      toast.error(error?.message || "Error al mostrar la imagen");
    },
    onSettled: () => {
      setLoader(false);
    },
  });
};
