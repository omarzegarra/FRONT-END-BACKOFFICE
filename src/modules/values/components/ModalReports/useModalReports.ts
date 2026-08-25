import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { ICustodyLetter } from "../../interfaces/response/custody-letter.interface";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useRowSelection } from "@global/providers/RowSelectionProvider";
import { IBodyReportRequest } from "modules/values/modules/custody/interfaces/request/body-report-letter.interface";
import { sendReport } from "modules/values/services/letter.service";
import { LetterInstructionMapper } from "modules/values/interfaces/response/register-letter-instruction.interface";

export const useModalReports = (data: ICustodyLetter | LetterInstructionMapper) => {
  const [step, setStep] = useState(0);
  const user = useAuthStore((state) => state.user);
  const {selectRow, toggleSelectAllRows } = useRowSelection();

  const handleNextStep = () => {
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  const resetStep = () => {
    setStep(0);
  };

  const queryClient = useQueryClient();

  const { mutateAsync: sendReportMutation, isPending } = useMutation({
    mutationKey: ["send-report-mutation"],
    mutationFn: (body: IBodyReportRequest) => sendReport(body),
    onSuccess: () => {
      toggleSelectAllRows([]);
      queryClient.invalidateQueries({
        queryKey: ["get-custody"],
      });
      queryClient.invalidateQueries({
        queryKey: ["edit-instruction"],
      })
    }
  });

  const handleSendReport = async () => {

    const cartas = selectRow.length > 0
      ? selectRow.map(item => item.letterCode.toString())
      : [data.letterCode.toString()];

    await sendReportMutation({
      codEmpresa: data.companyCode.toString(),
      cartas,
      usuario: user
    });

    handleNextStep();
  };


  return {
    step,
    handleNextStep,
    handlePrevStep,
    resetStep,
    isPending,
    handleSendReport
  };
};
