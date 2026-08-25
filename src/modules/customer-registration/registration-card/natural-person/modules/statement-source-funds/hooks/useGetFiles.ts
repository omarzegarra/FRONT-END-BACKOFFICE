import { useMutation } from "@tanstack/react-query";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useStatementSourceFundsStore } from "../store/useStatementSourceFundsStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { fileKeys } from "../const";
import { getMultipleFiles } from "../service/source-funds.service";
import { FilesKeySourceFunds, StatementSourceFunds } from "../enum";
import { IFileUrlDropzoneProps } from "../interface/file-url-dropzone.interface";

export const useGetFiles = () => {
  const company = useCompanyStore((state) => state.company);
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const sourceFunds = useStatementSourceFundsStore(
    (state) => state.initialValues
  );
  const setLoader = useLoaderStore((state) => state.setLoader);

  const getNameTypeFile = (URLfile: string) => {
    const lastUrlSlice = URLfile.split("/").pop();
    const type = lastUrlSlice?.split(".").pop();
    const name = lastUrlSlice?.split(".")[0] + "." + type;
    const decodedName = decodeURIComponent(name || "");
    return { name: decodedName, type };
  };

  const { mutateAsync } = useMutation({
    mutationKey: ["getFiles-source-funds"],
    mutationFn: async (
      handleFileSourceFunds: (
        name: FilesKeySourceFunds,
        files: IFileUrlDropzoneProps[]
      ) => void
    ) => {
      setLoader(true);
      for (const { key, type, value } of fileKeys) {
        if (!sourceFunds.originFunds.includes(value)) continue;
        const response = await getMultipleFiles({
          companyCode: company,
          clientCode: customerCode,
          nameFile: type,
        });
        if (response.data) {
          const newFiles = response.data.map((file) => {
            const { name } = getNameTypeFile(file);

            return {
              url: file,
              name,
            };
          });
          handleFileSourceFunds(key, newFiles);
        }
      }
    },
    onSuccess: () => {},
    onError: (error) => {
      toast.error(error.message || "Error al obtener los archivos");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    mutateAsync,
  };
};
