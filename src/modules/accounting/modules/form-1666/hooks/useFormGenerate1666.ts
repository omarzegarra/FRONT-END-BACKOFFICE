import { useForm } from "react-hook-form"
import { FormGenerateform1666Schema, formGenerateform1666Schema } from '../schema/form1666.schema';
import { yupResolver } from "@hookform/resolvers/yup"
import { useMutation } from "@tanstack/react-query";
import { generateFromForm } from "../service/form1666.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { toast } from "react-toastify";

export const useFormGenerate1666 = () => {

  const setLoader = useLoaderStore(state => state.setLoader);

  const { control, handleSubmit, formState: { isValid} } = useForm<FormGenerateform1666Schema>({
    defaultValues: {
      year: "",
      month: "",
    },
    mode: "all",
    resolver: yupResolver(formGenerateform1666Schema)
  })

  const { mutateAsync } = useMutation({
    mutationKey: ["generate-from-form"],
    mutationFn: async (data: FormGenerateform1666Schema) => {
      setLoader(true);
      const [year, month] = data.month.split("-");
      const response = await generateFromForm(year, month);
      return response;
    },
    onSuccess: (response) => {
      const disposition = response.headers["content-disposition"];

      let filename = "formulario-1666"; // valor por defecto

      if (disposition) {
        const match = disposition.match(/filename="?([^"]+)"?/);
        if (match?.[1]) {
          filename = match[1];
        }
      }
      downloadFile(response.data, filename);
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    }
  })

  const onSubmit = async(data: FormGenerateform1666Schema) => {
    console.log(data);
    await mutateAsync(data);
  }

  return {
    control,
    handleSubmit: handleSubmit(onSubmit),
    isValid 
  }
}
