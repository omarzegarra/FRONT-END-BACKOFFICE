import { useParams } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useState } from "react";
import { IValuesCustodyLetter } from "modules/values/interfaces/response/custody-letter.interface";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { IBodyDeleteValueRequest, IParamsUploadValueRequest } from "modules/values/modules/custody/interfaces/request/body-value-letter.interface";
import { deleteValue, uploadValue } from "modules/values/modules/custody/services/value.service";
import { useRegisterLetterProvider } from "../../../providers/RegisterLetterProvider";
import { useUploadFileValue } from "modules/values/hooks/useUploadFileValue";

export const useRowEditLetter = (data: IValuesCustodyLetter) => {

  const { slug: [companyCode, letterCode] } = useParams<{ slug: string[]; }>();
  const [isPreview, setIsPreview] = useState(false);
  const [isOpenModalUpload, setIsOpenModalUpload] = useState(false);
  const user = useAuthStore((state) => state.user);
  const { file, onResetUploadFile, onSetValueData } = useRegisterLetterProvider();

  const handleToggleModalUpload = () => {
    setIsOpenModalUpload(!isOpenModalUpload);
  };

  const handleTogglePreview = () => {
    if (!data.isExistUploadFile) return;
    setIsPreview(!isPreview);
  };

  const queryClient = useQueryClient();

  const { mutateAsync: deleteValueMutate, isPending: isPendingDelete } = useMutation({
    mutationKey: ["delete-value"],
    mutationFn: (body: IBodyDeleteValueRequest) => deleteValue(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["edit-instruction"] });
      toast.success("Valor anulado correctamente");
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  const handleDelete = async (valueCode: number, user: string) => {
    await deleteValueMutate({
      codEmpresa: +companyCode,
      codCarta: +letterCode,
      codValor: valueCode,
      usuario: user
    });
  };

  const { isPendingUploadFile, uploadFileValueMutation } = useUploadFileValue(onResetUploadFile);

  const handleUploadFileValue = async () => {
    const formData = new FormData();
    formData.append("file", file);


    await uploadFileValueMutation({
      params: {
        codCarta: +letterCode,
        codEmpresa: +companyCode,
        codValor: data.valueCode,
        usuLog: user
      },
      body: formData,
    });
  };

  return {
    onSetValueData,
    handleDelete,
    isPendingDelete,
    handleTogglePreview,
    isPreview,
    handleToggleModalUpload,
    isOpenModalUpload,
    handleUploadFileValue,
    isPendingUploadFile
  };
};
