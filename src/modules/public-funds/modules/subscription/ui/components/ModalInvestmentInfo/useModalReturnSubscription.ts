import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useFilterParamsSubscriptionFund } from "../../../store/useFilterParamsSubscriptionFund";
import { returnSubscriptionRequest } from "../../../services/subscription.service";
import { useSubscriptionContext } from "../../../provider/SubscriptionFundProvider";
import { STATUS_ACTIONS } from "modules/public-funds/const";
import { useForm } from "react-hook-form";
import { returnSubscriptionSchema, ReturnSubscriptionSchema } from "../../../schema/return-subscription-request.schema";
import { yupResolver } from "@hookform/resolvers/yup";

interface Props {
  onClose: () => void;
  onCloseModalInvesmentInfo: () => void;
}

export const useModalReturnSubscription = ({ onClose, onCloseModalInvesmentInfo }: Props) => {
  const { investmentRequest, placementType } = useSubscriptionContext();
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
    mutationFn: (body: FormData) => {
      setLoader(true);
      return returnSubscriptionRequest(body);
    },
    onSuccess: (data) => {
      toast.success(data.message);
      onClose();
      onCloseModalInvesmentInfo();
      queryClient.invalidateQueries({ queryKey: ['getListSubscriptions', { urlParams, bodyRequest }, userCode, placementType], });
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
    const formData = new FormData();
    formData.append("codReg", investmentRequest.codRegistro);
    formData.set("estado", STATUS_ACTIONS.registrado);
    formData.set("user", user);
    formData.set("observacion", data.observation);
    await mutateAsync(formData);
  };

  return {
    handleSubmit: handleSubmit(onSubmit),
    control
  };
};
