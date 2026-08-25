import { useForm } from "react-hook-form";
import {
  formQuantitySchema,
  FormQuantitySchemaType,
} from "../../../scgema/form-quantity.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { editQuantityOrder } from "../../../services/order-viewer.service";
import { useOrderViewer } from "../../../provider/OrderViewerProvide";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { queryClient } from "@global/providers";

export const useModalEditQuantity = () => {
  const { order, closeEditQuantityModal } = useOrderViewer();

  const user = useAuthStore((state) => state.user);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const formEditQuantity = useForm<FormQuantitySchemaType>({
    defaultValues: {
      quantity: "",
    },
    mode: "onChange",
    resolver: yupResolver(formQuantitySchema),
  });

  const { mutateAsync } = useMutation({
    mutationKey: ["editQuantity"],
    mutationFn: async (data: FormQuantitySchemaType) => {
      setLoader(true);

      return await editQuantityOrder({
        cantidadEjecutada: data.quantity,
        nroOrden: order?.orderNumber ?? "",
        linea: order?.lineNumber ?? "",
        ctit11: order?.sharesToSell ?? "",
        usuario: user,
      });
    },
    onSuccess: (data) => {
      closeEditQuantityModal();
      toast.success(data.message);
      formEditQuantity.reset();
      queryClient.invalidateQueries({
        queryKey: ["order-viewer-list"],
      });
      window.dispatchEvent(new Event('order-viewer:refresh'));
    },
    onError: (error) => {
      toast.error(error.message || "Error al editar la cantidad");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const onSubmit = async (data: FormQuantitySchemaType) => {
    await mutateAsync(data);
  };

  return {
    onSubmit: formEditQuantity.handleSubmit(onSubmit),
    control: formEditQuantity.control,
    isValid: formEditQuantity.formState.isValid,
    errors: formEditQuantity.formState.errors,
  };
};
