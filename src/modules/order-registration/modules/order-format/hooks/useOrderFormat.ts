import { useForm } from "react-hook-form";
import { orderFormatSchema, OrderFormatSchema } from "../schema/order-format.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { IOrderFormatDownloadBody } from "../interfaces/order-format.inteface";
import { downloadOrderFormat } from "../services/order-format.service";
import { orderFormatSchemaToBody } from "../adapters/order-format.adapter";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { useGetListFormatType } from "../../register-orders/hooks/useGetListFormatType";
import { useGetListOperationType } from "../../register-orders/hooks/useGetListOperationType";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useState } from "react";
import { useGetListClients } from "../../register-orders/hooks/useGetListClients";

export const useOrderFormat = () => {
  const [search, setSearch] = useState("");

  const { control, formState: { isValid }, handleSubmit } = useForm<OrderFormatSchema>({
    defaultValues: {
      addPage: false,
      customer: "",
      format: "",
      operationType: "",
      date: "",
    },
    mode: "onChange",
    resolver: yupResolver(orderFormatSchema)
  });

  const { formatTypeList } = useGetListFormatType();
  const { clientsList, isFetchingClients } = useGetListClients(search);
  const { operationTypeList } = useGetListOperationType();
  const setLoader = useLoaderStore((state) => state.setLoader);


  const { mutateAsync } = useMutation({
    mutationFn: (body: IOrderFormatDownloadBody) => {
      setLoader(true);
      return downloadOrderFormat(body);
    },
    onSuccess: (data) => {
      downloadFile(data, "formato-ordenes.pdf");
      toast.success("Formato generado exitosamente");
    },
    onError: (data) => {
      toast.error(data.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const onSubmit = async (data: OrderFormatSchema) => {
    const body = orderFormatSchemaToBody(data);
    await mutateAsync(body);
  };

  return {
    control,
    isValid,
    handleSubmit: handleSubmit(onSubmit),
    formatTypeList,
    operationTypeList,
    clientsList,
    isFetchingClients,
    setSearch
  };
};
