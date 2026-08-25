import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { downloadCertificates } from "../../../services/subscription.service";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { toast } from "react-toastify";

export const useDownloadCertificate = () => {

  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync: downloadCertificate, isPending: isPendingDownloadCertificate } = useMutation({
    mutationFn: (data: string) => {
      setLoader(true);
      return downloadCertificates(data);
    },
    onSuccess: (data) => {
      const fileNameComplete = data.headers["content-disposition"] || "";

      const fileName =
        fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "doc_firmado.pdf";

      downloadFile(data.data, fileName);
      toast.success('Se ha descargado el certificado de participación.');
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    }
  });

  return {
    downloadCertificate,
    isPendingDownloadCertificate
  };
}
