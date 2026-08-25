import { useForm } from "react-hook-form";
import {
  chatObservationSchema,
  ChatObservationSchema,
} from "../schema/chat-observation.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { approveObservation, sendChatObservation } from "../service/observation.service";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { IChatFormObservation } from "../interface/observations.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useGetFileObservation } from "modules/customer-registration/hooks/useGetFileObservation";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { queryClient } from "@global/providers";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";

export const useChatFormObservation = (
  dataObservation: IChatFormObservation
) => {
  const { customer } = useConsultCard();
  const userCode = useAuthStore((state) => state.code);
  const setLoader = useLoaderStore((state) => state.setLoader);
  const optionModule = useNavigationStore((state) => state.optionsSelected);

  const formChatObservation = useForm<ChatObservationSchema>({
    defaultValues: {
      message: "",
      files: [],
    },
    mode: "all",
    resolver: yupResolver(chatObservationSchema),
  });

  const { onGetFileObservation } = useGetFileObservation();

  const { mutateAsync } = useMutation({
    mutationKey: ["send-chat-observation"],
    mutationFn: async (data: ChatObservationSchema) => {
      setLoader(true);
      const formData = new FormData();
      formData.append("codCliente", String(customer.accountCode));
      formData.append("codEmpresa", customer.company);
      formData.append("mensaje", data.message);
      formData.append("idChat", dataObservation.idChat || "0");
      formData.append("codUsuario", userCode);
      formData.append("codsubfun", String(optionModule[0]?.code) || "");
      data.files.forEach((file) => {
        formData.append("archivos", file as File);
      });

      const response = await sendChatObservation(formData);
      return response;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["get-observations"],
      });
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { mutateAsync: onApproveObservation } = useMutation({
    mutationKey: ["approve-observation"],
    mutationFn: async () => {
      setLoader(true);
      return await approveObservation(
        customer.accountCode.toString(),
        customer.company,
        userCode
      );
    },
    onSuccess: (data) => {
      toast.success(data.message);
      // Invalidar queries para refrescar los datos
      queryClient.invalidateQueries({
        queryKey: ["get-observations"],
      });
      queryClient.invalidateQueries({
        queryKey: ["customer-consult-card"],
      });
      // Recargar la página después de un breve delay
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const handleSendApproveCustomer = async() => {
    await onApproveObservation();
  }

  const onSubmit = async (data: ChatObservationSchema) => {
    await mutateAsync(data);
    formChatObservation.reset();
  };

  const onDownloadFile = async (idFile: string) => {
    const response = await onGetFileObservation(idFile);
    if (response?.data?.url) {
      await downloadFile(response.data.url, response.data.nombreDocumento);
    }
  };

  return {
    control: formChatObservation.control,
    handleSubmit: formChatObservation.handleSubmit(onSubmit),
    isValid: formChatObservation.formState.isValid,
    onDownloadFile,
    handleSendApproveCustomer,
    customer
  };
};
