import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  LiquidityIndexSchemaType,
  liquidityIndexSchema,
} from "./schema/LiquidityIndexSchema";
import { useMutation } from "@tanstack/react-query";
import { getLiquidityIndex } from "./services/liquidity-index.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export const useLiquidityIndex = () => {

  const router = useRouter();

  const setLoader = useLoaderStore((state) => state.setLoader);

  const {
    handleSubmit,
    control,
    formState: { errors, isValid },
    reset,
  } = useForm<LiquidityIndexSchemaType>({
    defaultValues: {
      fileDate: "",
    },
    resolver: yupResolver(liquidityIndexSchema),
    mode: "onChange",
  });

  const { mutateAsync: onLiquidityIndex, isPending: isPendingLiquidityIndex } =
    useMutation({
      mutationKey: ["liquidityIndex"],
      mutationFn: async (data: LiquidityIndexSchemaType) => {
        setLoader(true);
        const [anio, mes, dia] = data.fileDate.split("-");

        const newData = dia + mes + anio;

        return getLiquidityIndex(newData);
      },
      onSuccess: (response) => {
        const url = window.URL.createObjectURL(response);
        const a = document.createElement("a");
        a.href = url;
        a.download = "archivo.zip";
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

  const onSubmit = async (data: LiquidityIndexSchemaType) => {
    await onLiquidityIndex(data);
  };

  const goBack = () => {
    router.back();
  }

  return {
    onSubmit,
    handleSubmit,
    control,
    isValid,
    isPendingLiquidityIndex,
    goBack
  };
};
