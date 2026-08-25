import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { IDownloadDocFirmado } from "../interfaces/subscription-actions.interface";
import { downloadDocFirmado } from "../services/subscription.service";


export const useDownloadDocFirmado = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    
    const { mutateAsync: downloadDocumentoFirmado, isPending: isPendingDownloadContract } = useMutation({
        mutationFn: (data: IDownloadDocFirmado) => {
            setLoader(true);
            return downloadDocFirmado(data);
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";

            const fileName =
                fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "doc_firmado.pdf";

            downloadFile(data.data, fileName);
            toast.success('Se ha descargado el documento firmado.');
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        downloadDocumentoFirmado,
        isPendingDownloadContract
    };
}