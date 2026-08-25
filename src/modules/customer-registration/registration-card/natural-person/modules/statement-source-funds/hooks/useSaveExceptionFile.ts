import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { saveExceptionFile } from "modules/customer-registration/services/natural-person.service";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { toast } from "react-toastify";

interface ISaveExceptionFile {
  company: string;
  file: File;
}

export const useSaveExceptionFile = () => {
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync: onSaveExceptionFile } = useMutation({
    mutationKey: ["save-exception-file"],
    mutationFn: async ({ company, file }: ISaveExceptionFile) => {
      setLoader(true);
      const formdata = new FormData();
      formdata.append("evidenciaFile", file);
      formdata.append("codEmpresa", company);
      formdata.append("codCliente", customerCode);
      const response = await saveExceptionFile(formdata);
      return response;
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    onSaveExceptionFile,
  };
};
