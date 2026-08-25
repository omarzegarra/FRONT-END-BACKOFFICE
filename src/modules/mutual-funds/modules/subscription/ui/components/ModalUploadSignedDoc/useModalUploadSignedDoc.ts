import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useFilterParamsSubscriptionFund } from "../../../store/useFilterParamsSubscriptionFund";
import { useUploadSignedDocMutation } from "../../../hooks/useUploadSignedDocMutation";
import { useFMSubscriptionContext } from "../../../provider/FMSubscriptionFundProvider";

export const useModalUploadSignedDoc = () => {
  const { investmentRequest } = useFMSubscriptionContext();
  const urlParams = useFilterParamsSubscriptionFund((state) => state.urlParams);
  const bodyRequest = useFilterParamsSubscriptionFund((state) => state.bodyRequest);
  const userCode = useAuthStore((state) => state.code);

  const [step, setStep] = useState(0);
  const [message, setMessage] = useState("");

  const { mutateAsync, isPending, data, isSuccess } = useUploadSignedDocMutation();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (isSuccess) {
      setMessage(data.message);
      handleNextStep();
    }
  }, [data]);

  const handleNextStep = () => {
    setStep(step + 1);
  };

  const resetStep = () => {
    setStep(0);
    if (step === 1) {
      queryClient.invalidateQueries({
        queryKey: ["getFMListSubscriptions", { urlParams, bodyRequest }, userCode],
      });
    }
  };

  const handleSignedDocUpload = async (file: File[]) => {
    const formData = new FormData();
    formData.append("file", file[0]);
    formData.append("idOperacion", investmentRequest.codRegistro);

    await mutateAsync(formData);
  };


  return {
    step,
    resetStep,
    message,
    handleSignedDocUpload,
    isPending
  };
};
