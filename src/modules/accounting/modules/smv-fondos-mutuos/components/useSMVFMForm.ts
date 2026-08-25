import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { generateZipSMVFondosMutuos } from "../services/smvFondosMutuos.services";

interface SMVFMFormProps {
  fileDate: string;
  filePath?: string;
}

export const useSMVFMForm = () => {
  const router = useRouter();
  const { setLoader } = useLoaderStore();
  const { control, handleSubmit, formState: { errors, isValid }, reset } = useForm<SMVFMFormProps>({
    defaultValues: {
      fileDate: null,
    },
    mode: "onChange",
    resolver: async (data) => {
      const errors = {} as any;

      if (!data.fileDate) {
        errors.fileDate = { type: "required", message: "La fecha de archivo es obligatoria." };
      }

      return { values: data, errors };
    },
  });

  const { mutateAsync: onGenerateFile, isPending } = useMutation({
    mutationKey: ["generateZipSMVFondosMutuos"],
    mutationFn: async (data: SMVFMFormProps) => {
      const [anio, mes, dia] = data.fileDate.split("-");
      setLoader(true);
      return await generateZipSMVFondosMutuos(+dia, +mes, +anio);
    },
    onSuccess: async (response: any) => {
      const disposition = response.headers["content-disposition"];
      let filename = "reporte_fm";

      if (disposition) {
        const match = disposition.match(/filename="?([^"]+)"?/);
        if (match?.[1]) {
          filename = match[1];
        }
      }

      const blob = new Blob([response.data], { type: response.headers["content-type"] });
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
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
    }
  });

  const onSubmit = async (data: SMVFMFormProps) => {
    await onGenerateFile(data);
  };

  const goBack = () => {
    router.back();
  };

  return {
    errors,
    control,
    isValid,
    isPending,
    goBack,
    onSubmit,
    handleSubmit,
  };
};
