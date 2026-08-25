import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { ChatObservationSchema } from "modules/customer-registration/modules/observations/schema/chat-observation.schema";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { useForm } from "react-hook-form";
import { approveCompliance, ApproveCompliance } from "../schema/approve-compliance.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { approveObservation, sendChatObservation, senFileApproveCompliance } from "modules/customer-registration/modules/observations/service/observation.service";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";
import { useGetFileObservation } from "modules/customer-registration/hooks/useGetFileObservation";

export const useApproveComplianceForm = () => {
  const { customer } = useConsultCard();
  const userCode = useAuthStore((state) => state.code);
  const setLoader = useLoaderStore((state) => state.setLoader);
  const optionModule = useNavigationStore((state) => state.optionsSelected);

  const formAddFilesApproveCompliance = useForm<ApproveCompliance>({
    defaultValues: {
      files: [],
    },
    mode: "all",
    resolver: yupResolver(approveCompliance),
  });

  // const { onGetFileObservation } = useGetFileObservation();

  const { mutateAsync } = useMutation({
    mutationKey: ["send-approve-observation-by-compliance"],
    mutationFn: async (data: ApproveCompliance) => {
      setLoader(true);
      const formData = new FormData();
      formData.append("codCliente", String(customer.accountCode));
      formData.append("codEmpresa", String(customer.company))
      data.files.forEach((file) => {
        formData.append("archivos", file as File);
      });
      const response = await senFileApproveCompliance(formData);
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
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const handleSendApproveCustomer = async() => {
    const values = formAddFilesApproveCompliance.getValues();
    console.log("ENTRAAA")
    console.log(values.files.length)
    console.log(JSON.stringify(values))
    if(values.files.length > 0){
      await onSubmit(values)
    }
    await onApproveObservation();
  }

  const onSubmit = async (data: ApproveCompliance) => {
    await mutateAsync(data);
    formAddFilesApproveCompliance.reset();
  };

  return {
    control: formAddFilesApproveCompliance.control,
    handleSubmit: formAddFilesApproveCompliance.handleSubmit(onSubmit),
    isValid: formAddFilesApproveCompliance.formState.isValid,
    handleSendApproveCustomer,
    customer
  };
};