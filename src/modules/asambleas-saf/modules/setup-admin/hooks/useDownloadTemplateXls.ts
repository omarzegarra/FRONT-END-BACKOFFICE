import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { downloadTemplateXls } from "../service/setup-asamblea.service";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { NAME_ASAMBLEA_TEMPLATE_XLS } from "../const";
import { toast } from "react-toastify";

export const useDownloadTemplateXls = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    
    const { mutateAsync: downloadAsamTemplate} = useMutation({
        mutationFn: (fileName: String) => {
            setLoader(true);
            return downloadTemplateXls(fileName);
        },
        onSuccess: (data) => {
            downloadFile(data.data, NAME_ASAMBLEA_TEMPLATE_XLS);
            toast.success('Se ha descargado el archivo.');
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        downloadAsamTemplate
    };
}