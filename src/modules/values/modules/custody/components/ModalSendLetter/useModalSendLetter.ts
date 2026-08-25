import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useUploadLetterMutation } from "modules/values/modules/custody/hooks/useUploadLetterMutation";
import { SelectedCodes } from "modules/values/interfaces/response/custody-letter.interface";

export const useModalSendLetter = (codes: SelectedCodes) => {
  const [step, setStep] = useState(0);
  const [message, setMessage] = useState("");

  const { mutateAsync, isPending, data, isSuccess } = useUploadLetterMutation();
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
        queryKey: ["get-custody"],
      });
      queryClient.invalidateQueries({
        queryKey: ["edit-instruction"],
      });

      return;
    }
  };

  const handleLetterUpload = async (file: File[]) => {
    const formData = new FormData();
    formData.append("file", file[0]);

    await mutateAsync({
      body: formData,
      companyCode: codes.companyCode,
      letterCode: codes.letterCode,
      user: codes.userRegLetter
    });
  };


  return {
    step,
    resetStep,
    message,
    handleLetterUpload,
    isPending
  };
};
