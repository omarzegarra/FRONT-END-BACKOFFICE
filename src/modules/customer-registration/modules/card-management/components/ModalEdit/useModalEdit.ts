import { useForm } from "react-hook-form";
import {
  editCavaliFormSchema,
  EditCavaliFormValues,
} from "../../schema/edit-cavali-form.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";
import { editCavali } from "modules/customer-registration/modules/consult-card/services/consult-card.service";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useModalEdit = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<EditCavaliFormValues>({
    defaultValues: {
      cavaliNumber: "",
    },
    resolver: yupResolver(editCavaliFormSchema),
    mode: "all",
  });

  const { customer } = useConsultCard();
  const user = useAuthStore(state => state.user)

  const onSubmit = (data: EditCavaliFormValues) => {
    mutateAsync(data);
  };

  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync, isPending } = useMutation({
    mutationKey: ["editCavali"],
    mutationFn: async(data: EditCavaliFormValues) => {
      setLoader(true);
      return await editCavali(data.cavaliNumber, customer.accountCode, customer.company, user,String(customer.documentType),String(customer.documentNumber));
    },
    onError: (error) => {
      toast.error(error.message)
    },
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: ['customer-consult-card'] });
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    control,
    handleSubmit,
    onSubmit,
    errors,
    isPending,
    isValid
  };
};
