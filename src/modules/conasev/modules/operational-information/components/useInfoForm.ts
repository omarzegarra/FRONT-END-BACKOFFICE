import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { generateZip } from "../services/conasev.services";

interface InfoFormProps {
  fileDate: string;
  filePath?: string;
}

export const useInfoForm = () => {
  const router = useRouter();
  const { setLoader } = useLoaderStore();
  const { control, handleSubmit, formState: { errors, isValid }, reset } = useForm<InfoFormProps>({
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
    mutationKey: ["generateZip"],
    mutationFn: async (data: InfoFormProps) => {
      const [anio, mes, dia] = data.fileDate.split("-");
      setLoader(true);
      return await generateZip(+dia, +mes, +anio);
    },
    onSuccess: async (response: any) => {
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
    }
  });

  const onSubmit = async (data: InfoFormProps) => {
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
