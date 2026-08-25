import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { IGenerateScheduleRequest } from "../interfaces/client-fundexp.interface";
import { generatePreliminarySchedule } from "../services/client-fundexp.service";

export const useGeneratePreliminarySchedule = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { mutateAsync: generateScheduleAsync } = useMutation({
        mutationFn: (request: IGenerateScheduleRequest) => {
            setLoader(true);
            return generatePreliminarySchedule(request);
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";

            const fileName =
                fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "cronograma_preliminar.pdf";

            downloadFile(data.data, fileName);
            toast.success("Se ha generado el cronograma preliminar satisfactoriamente.");
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        generateScheduleAsync
    };
}