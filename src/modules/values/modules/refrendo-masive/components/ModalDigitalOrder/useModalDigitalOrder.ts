import { useForm } from "react-hook-form";
import {
  digitalOrderSchema,
  DigitalOrderSchema,
} from "../../schema/digital-order.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect } from "react";
import { useRefrendoMasiveProvider } from "../../provider/RefrendoMasiveProvider";
import { useMutation } from "@tanstack/react-query";
import { refrendoMasive } from "../../services/refrendo-masive.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useGetClientListMancomunado } from "../../hooks/useGetClientListMancomunado";
import { useRefrendoMasiveParams } from "../../store/useRefrendoMasiveParams";

export const useModalDigitalOrder = () => {

  const { refrendo, modalDigitalOrder, resetRefrendos } = useRefrendoMasiveProvider();
  const setLoader = useLoaderStore((state) => state.setLoader);
  const userCode = useAuthStore((state) => state.code);

  const { clientsListMancomunado } = useGetClientListMancomunado(refrendo[0].clientCode, refrendo[0].hasClientRep);

  const formDigitalOrder = useForm<DigitalOrderSchema>({
    defaultValues: {
      principal: "",
      officer: "",
      nameOrder: "",
      files: [],
      hasClientRep: false
    },
    mode: "all",
    resolver: yupResolver(digitalOrderSchema),
  });

  const { mutateAsync } = useMutation({
    mutationFn: (body: FormData) => {
      setLoader(true);
      return refrendoMasive(body);
    },
    onSuccess: (data) => {
      toast.success(data.message);
      modalDigitalOrder.closeModal();
      resetRefrendos();
    },
    onError: (err) => {
      toast.error(err.message);
    },
    onSettled: () => {
      setLoader(false);
      resetRefrendos();
    }
  });

  const onSubmit = async (data: DigitalOrderSchema) => {
    const formData = new FormData();
    const orders = refrendo.map((item) => item.orderNumber).join(",");

    data.files.forEach((file: Blob) => {
      formData.append("file", file);
    });

    formData.append("arrayOrdenes", orders);
    formData.append("usuario", userCode);
    console.log(refrendo)
    console.log(data)

    const codCliManc = refrendo[0].proxyFlag === "0" && !data.hasClientRep
      ? data.nameOrder === "" ? "0" : data.nameOrder
      : "0";

    const codCliRep = refrendo[0].proxyFlag === "1" && data.hasClientRep
      ? data.nameOrder === "" ? "0" : data.nameOrder
      : "0";

    formData.append("codCliManc", codCliManc);
    formData.append("codCliRep", codCliRep);

    await mutateAsync(formData);
  };

  
  useEffect(() => {
    formDigitalOrder.reset({
      principal: refrendo[0].clientName,
      officer: refrendo[0].officer,
      hasClientRep: refrendo[0].hasClientRep,
      nameOrder: refrendo[0].hasClientRep ? refrendo[0].clientNameRep : "",
      files: [],
    });// eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasClientRepWatch = formDigitalOrder.watch("hasClientRep");

  return {
    control: formDigitalOrder.control,
    isValid: formDigitalOrder.formState.isValid,
    onSubmit: formDigitalOrder.handleSubmit(onSubmit),
    formDigitalOrder,
    clientsListMancomunado,
    hasClientRepWatch
  };
};
