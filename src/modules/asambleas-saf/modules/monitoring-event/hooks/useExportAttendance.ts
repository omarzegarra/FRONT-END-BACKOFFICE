import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { exportAttendanceExcel } from "../service/monitor-event.service";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { toast } from "react-toastify";

export const useExportAttendance = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);
    
    const { mutateAsync: exportAsistenciaAsync} = useMutation({
        mutationFn: (convocationId: number) => {
                    setLoader(true);
                    return exportAttendanceExcel(convocationId);
                },
                onSuccess: (data) => {
                    const fileNameComplete = data.headers["content-disposition"] || "";
        
                    const fileName =
                        fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "asistencia_report.xls";
        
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
        exportAsistenciaAsync
    };
}