import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { exportAgendaExcel } from "../service/puntos-agenda.service";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";

export const useExportAgendaExcel = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    
    const { mutateAsync: exportAgendaAsync} = useMutation({
        mutationFn: (anio: string) => {
            setLoader(true);
            return exportAgendaExcel(anio);
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";
            const fileName = fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "agenda_audit.xls";
        
            downloadFile(data.data, fileName);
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
        exportAgendaAsync
    };
}