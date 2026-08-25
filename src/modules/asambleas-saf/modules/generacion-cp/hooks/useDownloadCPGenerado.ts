import { useLoaderStore } from "@global/store/loader/useLoader";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { useMutation } from "@tanstack/react-query";
import { downloadCPGenerado } from "../service/generador-cp.service";
import { toast } from "react-toastify";

export const useDownloadCPGenerado = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    
    const { mutateAsync: downloadCartaPoder} = useMutation({
        mutationFn: (fileName: string) => {
                    setLoader(true);
                    return downloadCPGenerado(fileName);
                },
                onSuccess: (data) => {
                    const fileNameComplete = data.headers["content-disposition"] || "";
        
                    const fileName =
                        fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "cp_generado.pdf";
        
                    downloadFile(data.data, fileName);
                    toast.success('Se ha descargado la carta poder satisfactoriamente.');
                },
                onError: (error) => {
                    toast.error(error.message);
                },
                onSettled: () => {
                    setLoader(false);
                }
    });

    return {
        downloadCartaPoder
    };
}