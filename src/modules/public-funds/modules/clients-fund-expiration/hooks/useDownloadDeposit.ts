import { useLoaderStore } from "@global/store/loader/useLoader";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { downloadVoucher } from "../services/client-fundexp.service";

export const useDownloadDeposit = () => {
    const setLoader = useLoaderStore((state) => state.setLoader);

    const { mutateAsync: downloadDepositAsync } = useMutation({
        mutationFn: (depositId: number) => {
            setLoader(true);
            return downloadVoucher(depositId);
        },
        onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";

            const fileName =
                fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "deposit_test.pdf";

            downloadFile(data.data, fileName);
            toast.success("Se ha descargado el depósito satisfactoriamente.");
        },
        onError: (error) => {
            toast.error(error.message);
        },
        onSettled: () => {
            setLoader(false);
        }
    });

    return {
        downloadDepositAsync
    };
}