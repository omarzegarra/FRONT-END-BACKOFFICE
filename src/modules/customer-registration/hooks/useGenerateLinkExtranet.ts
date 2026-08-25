import { useMutation } from "@tanstack/react-query";
import { generateLinkExtranet } from "../services/customer-registration.service";
import { ICustomerDataConsultCard } from "../modules/consult-card/interface/customer-data.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";

export const useGenerateLinkExtranet = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync: onGnerateLinkExtranet } = useMutation({
    mutationKey: ["generate-link-extranet"],
    mutationFn: async (data: ICustomerDataConsultCard) => {
      // Si es empresa 22, abrir directamente la URL de extranet
      if (data.company === "22") {
        window.open("https://extranet.grupocorilst.com/", "_blank");
        return null;
      }
      
      setLoader(true);
      const response = await generateLinkExtranet({
        codigoCliente: data.customerCode,
        codigoEmpresa: +data.company,
        usuario: data.extraUser,
      });
      return response.data;
    },
    onSuccess: (data) => {
      // Solo abrir si no es empresa 22 (ya se abrió en mutationFn)
      if (data) {
        window.open(data, "_blank");
      }
    },
    onError: (error) => {
      toast.error(error?.message || "Error generating link");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    onGnerateLinkExtranet,
  };
};
