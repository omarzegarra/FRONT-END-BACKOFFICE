import { useUploadLetterMutation } from "modules/values/modules/custody/hooks/useUploadLetterMutation";
import { useQueryClient } from "@tanstack/react-query";
import { SelectedCodes } from "modules/values/interfaces/response/custody-letter.interface";
import { useCallback, useEffect, useState } from "react";

export const useModalFilesEditLetter = (codes: SelectedCodes) => {
  const [step, setStep] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  const { mutateAsync, isPending, data, isSuccess } = useUploadLetterMutation();
  const queryClient = useQueryClient();
  const handlePrevStep = () => {
      setStep(step - 1);
    };

  const handleNextStep = useCallback(() => {
    setStep(step + 1);
  },[step])

  useEffect(() => {
    if (isSuccess) {
      setMessage(data.message);
      handleNextStep();
    }
  }, [data, handleNextStep, isSuccess]);


  const resetStep = () => {
    setStep(0);

    if (step === 2) {
      queryClient.invalidateQueries({
        queryKey: ["edit-instruction"],
      });
    }
  };

  const handleFileChange = (file: File[]) => {
    setFile(file[0]);
    handleNextStep();
  };

  const handleLetterUpload = async () => {
    const formData = new FormData();
    formData.append("file", file);

    await mutateAsync({
      body: formData,
      companyCode: codes.companyCode,
      letterCode: codes.letterCode,
      user: codes.userRegLetter
    });
  };

  return {
    handleNextStep,
    handleLetterUpload,
    resetStep,
    handlePrevStep,
    handleFileChange,
    step,
    message,
    isPending,
  };
};
