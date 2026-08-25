import { useLoaderStore } from "@global/store/loader/useLoader";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { useMutation } from "@tanstack/react-query";
import { exportCPoderExcel } from "../service/generador-cp.service";
import { toast } from "react-toastify";
import { IGenCartaPoderResp } from "../interface/generador-cp.interface";
import { useGeneradorCPContext } from "../provider/GenCartaPoderProvider";

export const useExportCPoderExcel = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    const { generadorCPFiltersBody } = useGeneradorCPContext();
    
    
    const { mutateAsync: exportCartaPoderAsync} = useMutation({
        mutationFn: (request: IGenCartaPoderResp[]) => {
                    setLoader(true);
                    return exportCPoderExcel(generadorCPFiltersBody);
                },
                onSuccess: (data) => {
                    const fileNameComplete = data.headers["content-disposition"] || "";
        
                    const fileName =
                        fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "carta_poder_audit.xls";
        
                    downloadFile(data.data, fileName);
                    toast.success('Se ha exportado la información satisfactoriamente.');
                },
                onError: (error) => {
                    toast.error(error.message);
                },
                onSettled: () => {
                    setLoader(false);
                }
    });

    return {
        exportCartaPoderAsync
    };
}