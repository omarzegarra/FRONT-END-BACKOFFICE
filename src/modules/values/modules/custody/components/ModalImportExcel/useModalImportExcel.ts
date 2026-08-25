import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useAuthStore } from "@global/store/auth/useAuthStore";

import { queryClient } from "@global/providers";
import { useQueryParamsCustodyStore } from "modules/values/store/useQueryParamsCustodyStore";
import { importExcel } from "modules/values/services/custody.service";

export const useModalImportExcel = () => {

  const [step, setStep] = useState(0);
  const [message, setMessage] = useState("");

  const user = useAuthStore((state) => state.user);
  const userCode = useAuthStore((state) => state.code);
  const moduleSelected = useNavigationStore((state) => state.moduleSelected);
  const optionSelected = useNavigationStore((state) => state.optionsSelected);

  const bodyCustody = useQueryParamsCustodyStore((state) => state.bodyRequest);

  const setLoader = useLoaderStore((state) => state.setLoader);

  const handleNextStep = () => {
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  const resetStep = () => {
    setStep(0);

    if (step === 1 && bodyCustody.codEmpresa && bodyCustody.fechaInicio) {
      queryClient.invalidateQueries({
        queryKey: ["get-custody"],
      });

      return;
    }
  };

  const { mutateAsync:onImportExcel, isPending } = useMutation({
    mutationKey: ["import-excel"],
    mutationFn: (body:FormData) => {
      setLoader(true);
      return importExcel(body, userCode, user, moduleSelected?.code.toString(),optionSelected[0]?.code.toString());
    },
    onSuccess: (data) => {
      setMessage(data.message);
      handleNextStep();
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    }
  });

  const handleImportExcel = async (files: File[]) => {
    const formData = new FormData();
    formData.append("file", files[0]);
    await onImportExcel(formData);
  }

  return {
    step,
    handleNextStep,
    handlePrevStep,
    handleImportExcel,
    resetStep,
    isPending,
    message
  }
}
