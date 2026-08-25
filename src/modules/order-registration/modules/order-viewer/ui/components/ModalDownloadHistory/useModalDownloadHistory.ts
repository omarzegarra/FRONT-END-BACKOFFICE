import dayjs from "dayjs";
import { yupResolver } from "@hookform/resolvers/yup";
import { filterExportModalSchema, FilterExportModalSchema } from "modules/order-registration/modules/register-orders/schema/filter-export-modal.schema";
import { useForm } from "react-hook-form";
import { useDonwloadOrderReportMutation } from "../../../hooks/useDonwloadOrderReportMutation";
import { useOrderViewerParams } from "../../../store/useOrderViewerParams";
import { toast } from "react-toastify";

export const useModalDownloadHistory = (onClose: () => void) => {
	const {
		control,
		handleSubmit,
		formState: { isValid },
	} = useForm<FilterExportModalSchema>({
		defaultValues: {
			fromDate: "",
			toDate: "",
		},
		mode: "onChange",
		resolver: yupResolver(filterExportModalSchema),
	});

	const { onDownloadOrderReport } = useDonwloadOrderReportMutation();
	const urlParams = useOrderViewerParams((state) => state.urlParams);

	const onSubmit = async (data: FilterExportModalSchema) => {
		if (urlParams.broker && !['L', 'V'].includes(urlParams.broker)) {
			toast.error('Broker inválido. Use: L (Nacional) | V (Extranjero)');
			return;
		}

		const fromDate = dayjs(data.fromDate).startOf('day');
		const toDate = dayjs(data.toDate).startOf('day');

		if (fromDate.isAfter(toDate)) {
			toast.error('La fecha de inicio no puede ser mayor que la fecha de fin');
			return;
		}

		const diffDays = toDate.diff(fromDate, 'day');
		if (diffDays > 365) {
			toast.error('El rango de fechas no puede exceder 1 año');
			return;
		}

		await onDownloadOrderReport({
			fechaInicio: fromDate.format('DD/MM/YYYY'),
			fechaFin: toDate.format('DD/MM/YYYY'),
			tipoOperacion: urlParams.tipo === 'compras' ? 'C' : urlParams.tipo === 'ventas' ? 'V' : '',
			tipoInstrumento: urlParams.tipoAccion,
			broker: urlParams.broker,
		});

		onClose();
	};

	return {
		control,
		handleSubmit: handleSubmit(onSubmit),
		isValid,
	};
};
