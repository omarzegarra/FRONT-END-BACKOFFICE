import { useMutation, useQuery } from "@tanstack/react-query";
import { generateSchedule } from "../services/simulator.service";
import { toast } from "react-toastify";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { formatSchemaToFilterBody } from "../adapter/simulator-adapter";
import { SimulatorReqSchema } from "../schema/simulator.schema";
import { useSimulatorContext } from "../provider/SimulatorProvider";
import { IGetSimulatorResponse, ISimulatorFilterRequest } from "../interfaces/simulator.interface";
import CustomToast, { showCustomToast } from "../atoms/CustomToast";

export const useGenerateSchedule = () => {

	let { setShowSimulation, setScheduleSimulation } = useSimulatorContext();

	const { mutate: calculateSchedule, isPending: isPendingCalculate } = useMutation({
		mutationKey: ["saf-simulate"],
		mutationFn: async (simulationReq: ISimulatorFilterRequest) => {
			let response = await generateSchedule(simulationReq);
			return response.data
		},
		onSuccess: (data: IGetSimulatorResponse) => {

			setShowSimulation(true);

			if (!data.estado) {
				toast.error(data.mensaje);
				setShowSimulation(false);
			} else {

				showCustomToast({
					titulo: "SIMULADOR GRUPO CORIL SAF",
					mensaje: data.mensaje,
					tipo: "success",
					colorTitulo: "#071d08ff",
				});
				
				setShowSimulation(true);
			}

			setScheduleSimulation(data);

		},
		onError: (error) => {
			console.log(error)
			toast.error("Ocurrió un problema, intente nuevamente.");
		}
	});

	return {
		calculateSchedule,
		isPendingCalculate
	};
};