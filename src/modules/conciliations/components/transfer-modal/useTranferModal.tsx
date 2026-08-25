import {
  tranferAllAccount,
  tranferOnlyAccount,
} from "modules/conciliations/services/tranfer.service";
import { useSteps } from "@global/hooks/useSteps";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "react-toastify";
import { TranferAccountDataFormat } from "modules/conciliations/interfaces/response/tranfer.interface";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { IAccountPatrimonyData } from "modules/conciliations/interfaces/response/patrimony.interface";
import { formatDataPatrimonySend } from "modules/conciliations/adapter/format-data-patrimony";
import {
  formatTransferAccountData,
  formatTransferAccountsData,
} from "modules/conciliations/adapter/format-data-tranfer-account";

export const useTranferModal = (onClose: () => void) => {
  const { handleNextStep, resetStep, step } = useSteps();
  const [uploadFiles, setUploadFiles] = useState<File[] | null>(null);
  const [transferData, setTransferData] = useState<
    TranferAccountDataFormat | TranferAccountDataFormat[]
  >();
  const { selectRow, resetSelectRow } = useRowSelect<IAccountPatrimonyData>();
  const queryClient = useQueryClient();

  const handleClose = () => {
    if (step === 2) {
      queryClient.invalidateQueries({
        queryKey: ["get-patrimonies-with-account"],
      });

      resetSelectRow();
    }

    setUploadFiles(null);
    resetStep();
    onClose();
  };

  const handleGetFileStep = (files?: File[]) => {
    setUploadFiles(files);
    handleNextStep();
  };

  const { mutateAsync: onTranferOnlyAccount, isPending: isPendingOnlyTranfer } =
    useMutation({
      mutationKey: ["transfer-only-account-mutation"],
      mutationFn: (body: FormData) => tranferOnlyAccount(body),
      onSuccess: (data) => {
        const formatData = formatTransferAccountData(data.data);
        setTransferData(formatData);
        handleNextStep();
      },
      onError: (error) => {
        handleClose();
        toast.error(error.message);
      },
    });

  const { mutateAsync: onTranferAllAccount, isPending: isPendingAllTranfer } =
    useMutation({
      mutationKey: ["transfer-all-account-mutation"],
      mutationFn: (body: FormData) => tranferAllAccount(body),
      onSuccess: (data) => {
        const formatData = formatTransferAccountsData(data.data);
        setTransferData(formatData);
        handleNextStep();
      },
      onError: (error) => {
        handleClose();
        toast.error(error.message);
      },
    });

  const handleTranferAccount = async () => {
    try {
      const selectRowFormat = formatDataPatrimonySend(selectRow);

      const formData = new FormData();

      if (selectRow.length === 1) {
        uploadFiles &&
          formData.append("file", uploadFiles[0], uploadFiles[0].name);
        formData.append(
          "data",
          new Blob([JSON.stringify(selectRowFormat)], {
            type: "application/json",
          })
        );

        await onTranferOnlyAccount(formData);
      } else {
        uploadFiles &&
          uploadFiles.forEach((file) => {
            formData.append("files", file);
          });
        formData.append(
          "data",
          new Blob([JSON.stringify(selectRowFormat)], {
            type: "application/json",
          })
        );
        await onTranferAllAccount(formData);
      }
    } catch (error) {
      console.error("Transfer error:", error);
    }
  };

  return {
    step,
    resetStep,
    handleGetFileStep,
    handleTranferAccount,
    handleClose,
    transferData,
    selectRow,
    isPending: isPendingAllTranfer || isPendingOnlyTranfer,
  };
};

// prueba haciendo esto porfa :
// const formData = new FormData();
// formData.append("file", fileInput.files[0]);  // Archivo
// formData.append("data", new Blob([JSON.stringify(transferirCuentaRequest)], { type: "application/json" }));

// fetch("http://tu-api/transferir", {
//   method: "POST",
//   body: formData,
//   headers: {
//     "Accept": "application/json"
//   }
// });
