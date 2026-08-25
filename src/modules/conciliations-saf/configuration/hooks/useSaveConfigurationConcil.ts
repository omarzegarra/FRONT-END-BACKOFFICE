import { useMutation } from "@tanstack/react-query";
import { IConciliationConfigReq } from "../interface/conciliation-config.interface";
import { saveConcilConfig } from "../services/concilconfig.service";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { useConcilConfigContext } from "../provider/ConcilConfigProvider";

export const useSaveConfigurationConcil = () => {
	const setLoader = useLoaderStore((state) => state.setLoader);
	const { openModalRulesInfo } = useConcilConfigContext();

	const { mutate: saveConfig, isPending: isPendingSaveConfig } = useMutation({
		mutationKey: ["saf-concil-saveconfig"],
		mutationFn: async (configRequest: IConciliationConfigReq) => {
			let response = await saveConcilConfig(configRequest);
			return response.data
		},
		onSettled: () => {
            setLoader(false);
        },
		onSuccess: (data: any) => {
			toast.success("Se guardó satisfactoriamente. Puede proceder con la carga de archivos.");
			openModalRulesInfo();
		},
		onError: (error) => {
			toast.error(error.message);
		}
	});

	return {
		saveConfig,
		isPendingSaveConfig
	};
};