import { useCompanyPermission } from "modules/values/hooks/useCompanyPermission";
import { useForm } from "react-hook-form";
import { SignatureManagementSchema } from "../../schema/signature-management.schema";
import { useSignatureDataParams } from "../../store/useSignatureDataParams";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  getSendAuto,
  postSendAuto,
} from "../../services/signature-management.service";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";

export const useFilterSignatureManagementBox = () => {
  const [openModal, setOpenModal] = useState(false);
  const [modeAuto, setModeAuto] = useState(false);

  const setBodyRequest = useSignatureDataParams(
    (state) => state.setBodyRequest
  );
  const bodyRequest = useSignatureDataParams((state) => state.bodyRequest);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { isValid },
  } = useForm<SignatureManagementSchema>({
    defaultValues: {
      company: "",
    },
  });

  const toggleModal = () => {
    setOpenModal((prev) => !prev);
  };

  const { dataCompanyPermission } = useCompanyPermission("values");
  const companyWatch = watch("company");

  const onSubmit = (data: SignatureManagementSchema) => {
    setBodyRequest({ company: data.company });
    onGetModeByCompany(data.company);
  };

  const handleReset = () => {
    reset({ company: "" });
  };

  const { mutateAsync: onGetModeByCompany } = useMutation({
    mutationKey: ["mode-auto-company", { company: bodyRequest.company }],
    mutationFn: async (company: string) => {
      setLoader(true);
      return await getSendAuto(company);
    },
    onSuccess: (data) => {
      const { data: response } = data;
      const mode = response === "A" ? true : false;
      setModeAuto(mode);
    },
    onError: (error) => {
      toast.error(error.message || "Error al obtener el modo de la empresa.");
      setModeAuto(false);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { mutateAsync: onDisabledAutoMode } = useMutation({
    mutationKey: ["disable-auto-mode"],
    mutationFn: async () => {
      setLoader(true);
      return await postSendAuto(bodyRequest.company, "M");
    },
    onSuccess: () => {
      setModeAuto(false);
    },
    onError: (error) => {
      toast.error(error.message || "Error al desactivar el modo automático.");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { mutateAsync: onActiveAutoMode } = useMutation({
    mutationKey: ["disable-auto-mode"],
    mutationFn: async () => {
      setLoader(true);
      return await postSendAuto(bodyRequest.company, "A");
    },
    onSuccess: () => {
      setModeAuto(true);
    },
    onError: (error) => {
      toast.error(error.message || "Error al activar el modo automático.");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const handleEnabledStatus = () => {
    console.log(modeAuto)
    if (modeAuto) {
      onDisabledAutoMode()
    } else {
      onActiveAutoMode()
    }
  }

  return {
    control,
    handleSubmit,
    onSubmit,
    dataCompanyPermission,
    handleReset,
    isValid: companyWatch !== "" && isValid,
    openModal,
    toggleModal,
    modeAuto,
    handleEnabledStatus,
    bodyRequest
  };
};
