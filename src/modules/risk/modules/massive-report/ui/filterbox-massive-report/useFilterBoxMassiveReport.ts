import { useForm } from "react-hook-form";
import { massiveReportSchema, MassiveReportSchema } from "../../schemas/massive-report.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMassiveReportParams } from "../../store/useMassiveReportParams";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { processMassivePDF } from "../../services/massive-report.service";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { MassiveReportResultFormat } from "../../interfaces/massive-report.interface";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { useModal } from "@global/hooks/useModal";

export const useFilterBoxMassiveReport = () => {
	const setBodyRequest = useMassiveReportParams((state) => state.setBodyRequest);

	const { control, handleSubmit, formState: { isValid }, watch } = useForm<MassiveReportSchema>({
		resolver: yupResolver(massiveReportSchema),
		defaultValues: {
			date: new Date().toISOString().split('T')[0]
		}
	});

	const watchDate = watch("date");
	const modalMethods = useModal();
	const setLoader = useLoaderStore((state) => state.setLoader);
	const { selectRow, resetSelectRow } = useRowSelect<MassiveReportResultFormat>();

	const { mutateAsync: onProcessMassivePDF } = useMutation({
		mutationKey: ['process-massive-pdf'],
		mutationFn: async () => {
			setLoader(true);
			return await processMassivePDF({
				idProceso: selectRow[0].id,
				fecha: watchDate
			});
		},
		onSuccess: (data) => {
			downloadFile(data, `reporte-masivo.zip`);
			toast.success("Reporte descargado exitosamente");
		},
		onError: (data) => {
			toast.error(data.message);
		},
		onSettled: () => {
			setLoader(false);
			resetSelectRow();
		}
	});


	const onSubmit = (data: MassiveReportSchema) => {
		setBodyRequest(data);
		resetSelectRow();
	};


	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		isValid,
		selectRow,
		watchDate,
		onProcessMassivePDF,
		modalMethods
	};
};
