import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { IDownloadSubscriptionContract } from "../interfaces/subscription-actions.interface";
import { downloadPropioSubscriptionFile, downloadTerceroSubscriptionFile } from "../services/subscription.service";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useSubscriptionContext } from "../provider/SubscriptionFundProvider";
import { PLACEMENT_TYPE } from "modules/public-funds/const";


export const useDownloadSubscriptionFile = () => {
	const { placementType } = useSubscriptionContext();
    const setLoader = useLoaderStore((state) => state.setLoader);
    
	const { mutateAsync: downloadSubsFile, isPending: isPendingDownloadSubsFile } = useMutation({
		mutationFn: (data: IDownloadSubscriptionContract) => {
            setLoader(true);
			if(placementType == PLACEMENT_TYPE.propio) {
				return downloadPropioSubscriptionFile(data);
			} else {
				return downloadTerceroSubscriptionFile(data);
			}
		},
		onSuccess: (data) => {
            const fileNameComplete = data.headers["content-disposition"] || "";

            const fileName =
                fileNameComplete.split("filename=")[1]?.replace(/"/g, "") || "contrato.pdf";

            downloadFile(data.data, fileName);
			toast.success('Se ha descargado el contrato.');
		},
		onError: (error) => {
			toast.error(error.message);
		},
        onSettled: () => {
            setLoader(false);
        }
	});

	return {
		downloadSubsFile,
		isPendingDownloadSubsFile
	};
}