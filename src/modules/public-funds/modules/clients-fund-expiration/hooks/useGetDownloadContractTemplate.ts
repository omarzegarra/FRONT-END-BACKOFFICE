import { useMutation } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { getDownloadContractTemplate } from "../services/client-fundexp.service";

export const useGetDownloadContractTemplate = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { mutateAsync: downloadContractTemplateAsync, isPending: isFetchingContractTemplate } = useMutation({
        mutationFn: (contractId: number) => {
            setLoader(true);
            return getDownloadContractTemplate(contractId);
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";

            const fileName =
                fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "contrato_template.pdf";

            downloadFile(data.data, fileName);
            toast.success('Se ha descargado el contrato satisfactoriamente.');
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        downloadContractTemplateAsync,
        isFetchingContractTemplate
    };
}
