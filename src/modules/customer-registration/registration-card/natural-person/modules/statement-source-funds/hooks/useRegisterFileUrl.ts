import { useMutation } from "@tanstack/react-query";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useGeneralDataPersonStore } from "../../holder-data/store/useGeneralDataPersonStore";
import { usePercentageParticipationStore } from "modules/customer-registration/registration-card/percentege-participation/store/usePercentageParticipation";
import { useLoaderStore } from "@global/store/loader/useLoader";
import {
  getMultipleFiles,
  sendMultipleFiles,
} from "../service/source-funds.service";
import { getNameTypeFile } from "@global/utils/getNameTypeFile";
import { toast } from "react-toastify";
import { NAME_FILES } from "../interface/mutiple-files.interface";
import { IFileUrlDropzoneProps } from "../interface/file-url-dropzone.interface";

interface FileUrlDropzoneProps {
  typeFileSourceName: NAME_FILES;
  files: File[];
}

export const useRegisterFileUrl = () => {
  const company = useCompanyStore((state) => state.company);
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const generlData = useGeneralDataPersonStore((state) => state.initialValues);
  const pooledCustomers = usePercentageParticipationStore(
    (state) => state.initialValues
  );
  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync: onRegisterFileUrl } = useMutation({
    mutationKey: ["registerFileAndUrlSourceFunds"],
    mutationFn: async ({ files, typeFileSourceName }: FileUrlDropzoneProps) => {
      setLoader(true);
      const formData = new FormData();
      files.forEach((file) => formData.append("file", file));
      await sendMultipleFiles({
        companyCode: company,
        clientCode: customerCode,
        data: formData,
        documentNumber:
          +pooledCustomers.quantity > 1
            ? pooledCustomers.customer
            : generlData.docNumber,
        typeDocument:
          +pooledCustomers.quantity > 1
            ? pooledCustomers.customerParticipants[0].documentType
            : generlData.docType,
        nameFile: typeFileSourceName,
      });
      const response = await getMultipleFiles({
        companyCode: company,
        clientCode: customerCode,
        nameFile: typeFileSourceName,
      });
      const fileUrls = response.data.map((fileUrl) => {
        const { name } = getNameTypeFile(fileUrl);
        return {
          name,
          url: fileUrl,
        };
      });

      return fileUrls;
    },
    onSuccess: () => {},
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  return {
    onRegisterFileUrl,
  };
};
