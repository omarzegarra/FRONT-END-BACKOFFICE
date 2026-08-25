import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useFilterParamsSubscriptionFund } from "../../../store/useFilterParamsSubscriptionFund";
import { IActionSubscriptionBody } from "../../../interfaces/subscription-actions.interface";
import { cancelSubscriptionRequest } from "../../../services/subscription.service";
import { useSubscriptionContext } from "../../../provider/SubscriptionFundProvider";
import { STATUS_ACTIONS } from "modules/public-funds/const";


export const useModalCancelRequest = (onClose: () => void) => {
  const { investmentRequest, placementType } = useSubscriptionContext();
  const setLoader = useLoaderStore((state) => state.setLoader);
  
  const userCode = useAuthStore((state) => state.code);
  const queryClient = useQueryClient();
  const urlParams = useFilterParamsSubscriptionFund((state) => state.urlParams);
  const bodyRequest = useFilterParamsSubscriptionFund((state) => state.bodyRequest);
  const user = useAuthStore((state) => state.user);

  const { mutateAsync } = useMutation({
    mutationFn: (body: IActionSubscriptionBody) => {
      setLoader(true);
      return cancelSubscriptionRequest(body);
    },
    onSuccess: () => {
      toast.success("La solicitud ha sido anulada");
      onClose();
      queryClient.invalidateQueries({ queryKey: ['getListSubscriptions', { urlParams, bodyRequest }, userCode, placementType], });
    },
    onError: (error) => {
      toast.error(error.message);
      onClose();
    },
    onSettled: () => {
      setLoader(false);
    }
  });

  const onSubmit = async () => {
    await mutateAsync({
      codReg: investmentRequest.codRegistro,
      estado: STATUS_ACTIONS.anulado,
      usuario: user
    });
  };

  return {
    onSubmit
  };
};
