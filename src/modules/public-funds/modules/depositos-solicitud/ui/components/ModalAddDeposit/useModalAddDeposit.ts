import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { eliminarDeposito } from "../../../services/depositos.service";
import { useParams } from "next/navigation";

interface Props {
  onClose: () => void;
}

export const useModalAddDeposit = ({
  onClose,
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
      toast.success(data.message);
      onClose();
      queryClient.invalidateQueries({ queryKey: ['getInvestmentInfo', { codRegistro }] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    }
  });

  const onSubmit = async () => {
    await mutateAsync(null);
  };

  return {

    onSubmit
  };
};
