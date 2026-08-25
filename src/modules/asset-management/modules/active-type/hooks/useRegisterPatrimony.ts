import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import {
  createTypePatrimonies,
  updateTypePatrimony,
} from "../services/active-type.service";
import { formatRegisterPatrimony } from "../adapter/format-get-type-patrimonies.adapter";
import { ActiveTypeSchema } from "../schemas/active-type.schema";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";

export const useRegisterPatrimony = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync: onRegisterPatrimony } = useMutation({
    mutationKey: ["register-patrimony"],
    mutationFn: async (body: ActiveTypeSchema) => {
      setLoader(true);
      const bodyFormat = formatRegisterPatrimony(body);
      return await createTypePatrimonies(bodyFormat);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: ["typePatrimonies"],
      });
      toast.success(
        response.message || "Tipo de patrimonio registrado correctamente"
      );
    },
    onError: (error) => {
      toast.error(error.message || "Error al registrar el tipo de activo");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { mutateAsync: onUpdatePatrimony } = useMutation({
    mutationKey: ["register-patrimony"],
    mutationFn: async (body: ActiveTypeSchema) => {
      setLoader(true);
      const bodyFormat = formatRegisterPatrimony(body);
      return await updateTypePatrimony(bodyFormat);
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: ["typePatrimonies"],
      });
      toast.success(
        response.message || "Tipo de patrimonio actualizado correctamente"
      );
    },
    onError: (error) => {
      toast.error(error.message || "Error al registrar el tipo de activo");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    onRegisterPatrimony,
    onUpdatePatrimony,
  };
};
