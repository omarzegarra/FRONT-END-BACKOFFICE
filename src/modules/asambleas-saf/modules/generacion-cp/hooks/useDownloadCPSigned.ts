import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { downloadSignedCP } from "../service/generador-cp.service";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { toast } from "react-toastify";
import { IGenCartaPoderResp } from "../interface/generador-cp.interface";

export const useDownloadCPSigned = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    
    const { mutateAsync: mutateAsyncDownloadCP} = useMutation({
        mutationFn: (clienteCartaPoder: IGenCartaPoderResp) => {
                    setLoader(true);
                    return downloadSignedCP(clienteCartaPoder.nameFile, clienteCartaPoder.codFondo);
                },
                onSuccess: (data) => {
                    const fileNameComplete = data.headers["content-disposition"] || "";
        
                    const fileName =
                        fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "cp_firmado.pdf";
        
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
        mutateAsyncDownloadCP
    };
}