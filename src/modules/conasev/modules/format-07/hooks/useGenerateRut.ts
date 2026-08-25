import { useMutation } from "@tanstack/react-query";
import { generateRut } from "../services/format-07.service";
import { toast } from "react-toastify";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { useLoaderStore } from "@global/store/loader/useLoader";

export const useGenerateRut = (nextStep: () => void) => {

	const setLoader = useLoaderStore((state) => state.setLoader);

	const { mutateAsync, isPending: isPendingGenerate } = useMutation({
		mutationFn: (body: FormData) => {
			setLoader(true);
			return generateRut(body);
		},
		onSuccess: (data) => {
			nextStep();
			toast.success('RUT generado correctamente');
			downloadFile(data, 'rut.xlsx');
		},
		onError: () => {
			toast.error("Se ha producido un error interno. Por favor, contacte al equipo de soporte técnico.");
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	const handleGenerateRut = async (file: File) => {
		const body = new FormData();
		body.append('file', file);

		await mutateAsync(body);

		nextStep();
	};

	return {
		handleGenerateRut,
		isPendingGenerate
	};
};
