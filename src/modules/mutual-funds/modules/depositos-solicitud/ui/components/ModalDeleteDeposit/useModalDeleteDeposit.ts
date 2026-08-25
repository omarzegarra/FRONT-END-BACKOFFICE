import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { eliminarDeposito } from "../../../services/depositos.service";
import { useParams } from "next/navigation";

interface Props {
  onClose: () => void;
  codDeposito: string;
}

export const useModalDeleteDeposit = ({
  onClose,
  codDeposito
}: Props) => {
  const setLoader = useLoaderStore((state) => state.setLoader);
  const {id: codRegistro} = useParams<{id: string}>();  
  const queryClient = useQueryClient();


  const { mutateAsync } = useMutation({
    mutationFn: (codDeposito: string) => {
      setLoader(true);
      return eliminarDeposito(codDeposito);
    },
    onSuccess: (data) => {
      toast.success("Depósito eliminado correctamente");
      onClose();
      queryClient.invalidateQueries({ queryKey: ['getFMInvestmentInfo', { codRegistro }] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    }
  });

  const onSubmit = async () => {
    await mutateAsync(codDeposito);
  };

  return {
    onSubmit
  };
};
