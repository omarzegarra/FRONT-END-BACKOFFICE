import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { toast } from "react-toastify";
import { downloadDocumentConvocatoria } from "../service/convocatoria.service";

export const useDownloadDocConvocatoria = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { mutateAsync: mutateAsyncDownload } = useMutation({
        mutationFn: (fileName: string) => {
            setLoader(true);
            return downloadDocumentConvocatoria(fileName);
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";

            const fileName =
                fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "doc_convocatoria.pdf";

            downloadFile(data.data, fileName);
            toast.success('Se ha descargado el documento satisfactoriamente.');
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        mutateAsyncDownload
    };
}