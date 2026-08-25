import { useMutation } from "@tanstack/react-query";
import React from "react";
import { deleteAllFiles, deleteFile } from "../service/source-funds.service";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { NAME_FILES } from "../interface/mutiple-files.interface";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";

interface IDeleteFileSourceFundsProps {
  typeFileSource: NAME_FILES;
  fileName: string;
  keyOrigin: string;
}

interface IDeleteAllOriginFundsProps {
  typeFileSource: NAME_FILES;
  keyOrigin: string;
}

export const useDeleteFileSourceFunds = () => {
  const company = useCompanyStore((state) => state.company);
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync: onDeleteFile } = useMutation({
    mutationKey: ["deleteFileSourceFunds"],
    mutationFn: async ({
      fileName,
      typeFileSource,
      keyOrigin,
    }: IDeleteFileSourceFundsProps) => {
      setLoader(true);
      const response = await deleteFile({
        companyCode: company,
        clientCode: customerCode,
        keyFile: typeFileSource,
        nameFile: fileName,
        keyOrigin: keyOrigin,
      });
      return response;
    },
    onSuccess: () => {},
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  const { mutateAsync: onDeleteAllFiles } = useMutation({
    mutationKey: ["deleteAllFilesSourceFunds"],
    mutationFn: async ({
      keyOrigin,
      typeFileSource,
    }: IDeleteAllOriginFundsProps) => {
      setLoader(true);
      const response = await deleteAllFiles({
        companyCode: company,
        clientCode: customerCode,
        keyFile: typeFileSource,
        keyOrigin,
      });
      return response;
    },
    onSuccess: () => {
      toast.success("Todos los archivos eliminados correctamente");
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    onDeleteFile,
    onDeleteAllFiles,
  };
};
