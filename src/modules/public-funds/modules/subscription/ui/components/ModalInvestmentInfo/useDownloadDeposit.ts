import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { IDowndloadDeposit } from "../../../interfaces/subscription-actions.interface";
import { downloadDeposit } from "../../../services/subscription.service";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { toast } from "react-toastify";

export const useDownloadDeposit = () => {

  const setLoader = useLoaderStore((state) => state.setLoader);

  const { mutateAsync: downloadDepositAction, isPending: isPendingDownloadDeposit } = useMutation({
    mutationFn: (data: IDowndloadDeposit) => {
      setLoader(true);
      return downloadDeposit(data);
    },
    onSuccess: (data) => {
      const fileNameComplete = data.headers["content-disposition"] || "";

      const fileName =
        fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "doc_firmado.pdf";

      downloadFile(data.data, fileName);
      toast.success('Se ha descargado el archivo de deposito.');
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    }
  });

  return {
    downloadDepositAction,
    isPendingDownloadDeposit
  };
}
