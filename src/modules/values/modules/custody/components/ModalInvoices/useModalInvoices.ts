import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { invoiceUpload } from "../../services/invoice.service";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { SelectedCodes } from "modules/values/interfaces/response/custody-letter.interface";
import { IBodyInvoiceUpload } from "../../interfaces/request/body-invoices-letter.interface";

export const useModalInvoices = (codes: SelectedCodes) => {

  const [step, setStep] = useState(0);
  const [message, setMessage] = useState("");
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);

  const handleNextStep = () => {
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  const resetStep = () => {
    setStep(0);

    if (step === 1) {
      queryClient.invalidateQueries({
        queryKey: ["get-custody"],
      });

      return;
    }
  };

  const { mutateAsync, isPending } = useMutation({
    mutationKey: ["invoice-upload"],
    mutationFn: (body: IBodyInvoiceUpload) => invoiceUpload(body),
    onSuccess: (data) => {
      setMessage(data.message);
      handleNextStep();
    }
  });

  const handleInvoiceUpload = async (files: File[]) => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file);
    });

    await mutateAsync({
      body: formData,
      letterCode: codes.letterCode,
      companyCode: codes.companyCode,
      userLog: user
    });
  };


  return {
    step,
    handleNextStep,
    handlePrevStep,
    resetStep,
    handleInvoiceUpload,
    isPending,
    message
  };
};
