import { useLoaderStore } from "@global/store/loader/useLoader";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import {
  IntermediateAmountSchemaType,
  intermediateAmountSchema,
} from "./schema/intermediateAmount.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { getIntermediateAmounts } from "./services/intermediate-amounts.service";
import { toast } from "react-toastify";

export const useIntermediateAmounts = () => {
  const router = useRouter();

  const setLoader = useLoaderStore((state) => state.setLoader);

  const {
    handleSubmit,
    control,
    formState: { errors, isValid },
    reset,
  } = useForm<IntermediateAmountSchemaType>({
    defaultValues: {
      fileDate: "",
    },
    resolver: yupResolver(intermediateAmountSchema),
    mode: "onChange",
  });

  const { mutateAsync: onIntermediateAmount, isPending } = useMutation({
    mutationKey: ["intermediateAmounts"],
    mutationFn: async (data: IntermediateAmountSchemaType) => {
      setLoader(true);
      const [anio, mes, dia] = data.fileDate.split("-");

      const newData = dia + mes + anio;

      return getIntermediateAmounts(newData);
    },
    onSuccess: (response) => {

      const fileNameComplete = response.headers["content-disposition"] || "";
      const fileName = fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "doc_firmado.pdf";
      const url = window.URL.createObjectURL(response.data);
      const a = document.createElement("a");

      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      reset();

      toast.success("Archivo generado correctamente");
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const onSubmit = async (data: IntermediateAmountSchemaType) => {
    await onIntermediateAmount(data);
  };

  const goBack = () => {
    router.back();
  }

  return {
    isPending,
    onSubmit,
    handleSubmit,
    control,
    isValid,
    goBack
  };
};
