import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { ICapitalClientResponse } from "../interfaces/client-fundexp.interface";
import { generatePreliminarySchedulev2 } from "../services/client-fundexp.service";

export const usePreliminaryGenerateSchedule = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { mutateAsync: generateScheduleAsync } = useMutation({
        mutationFn: (request: ICapitalClientResponse) => {
            setLoader(true);
            return generatePreliminarySchedulev2(request);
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