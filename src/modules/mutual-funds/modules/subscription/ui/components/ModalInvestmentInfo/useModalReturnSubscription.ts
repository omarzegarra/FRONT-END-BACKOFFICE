import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useFilterParamsSubscriptionFund } from "../../../store/useFilterParamsSubscriptionFund";
import { returnSubscriptionRequest } from "../../../services/subscription.service";
import { STATUS_ACTIONS } from "modules/public-funds/const";
import { useForm } from "react-hook-form";
import { returnSubscriptionSchema, ReturnSubscriptionSchema } from "../../../schema/return-subscription-request.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useFMSubscriptionContext } from "../../../provider/FMSubscriptionFundProvider";

interface Props {
  onClose: () => void;
  onCloseModalInvesmentInfo: () => void;
}

export const useModalReturnSubscription = ({ onClose, onCloseModalInvesmentInfo }: Props) => {
  const { investmentRequest } = useFMSubscriptionContext();
  const setLoader = useLoaderStore((state) => state.setLoader);

  const userCode = useAuthStore((state) => state.code);
  const queryClient = useQueryClient();
  const urlParams = useFilterParamsSubscriptionFund((state) => state.urlParams);
  const bodyRequest = useFilterParamsSubscriptionFund((state) => state.bodyRequest);
  const user = useAuthStore((state) => state.user);

  const {
    control,
    handleSubmit,
  } = useForm<ReturnSubscriptionSchema>({
    defaultValues: {
      observation: "",
    },
    mode: "all",
    resolver: yupResolver(returnSubscriptionSchema),
  });


  const { mutateAsync } = useMutation({
    mutationFn: (body: { codReg: string; estado: string; user: string; observacion: string }) => {
      setLoader(true);
      return returnSubscriptionRequest(body);
    },
    onSuccess: (data) => {
      toast.success(data.message);
      onClose();
      onCloseModalInvesmentInfo();
      queryClient.invalidateQueries({ queryKey: ['getFMListSubscriptions', { urlParams, bodyRequest }, userCode], });
    },
    onError: (error) => {
      toast.error(error.message);
      onClose();
      onCloseModalInvesmentInfo();
    },
    onSettled: () => {
      setLoader(false);
    }
  });

  const onSubmit = async (data: ReturnSubscriptionSchema) => {
    await mutateAsync({
      codReg: investmentRequest.codRegistro,
      estado: STATUS_ACTIONS.registrado,
      user,
      observacion: data.observation,
    });
  };

  return {
    handleSubmit: handleSubmit(onSubmit),
    control
  };
};
