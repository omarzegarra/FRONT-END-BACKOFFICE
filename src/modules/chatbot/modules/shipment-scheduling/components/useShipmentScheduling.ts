import { useForm } from 'react-hook-form';
import { shipmentSchedulingSchema, ShipmentSchedulingSchema } from '../schemas/shipment-scheduling.schema';
import { yupResolver } from '@hookform/resolvers/yup';
import { useModal } from '@global/hooks/useModal';

export const useShipmentScheduling = () => {
	const { control, handleSubmit, watch, formState: { isValid } } = useForm<ShipmentSchedulingSchema>({
		resolver: yupResolver(shipmentSchedulingSchema),
	});

	const scheduleOptionWatch = watch('scheduleOption');

	const onSubmit = (data: ShipmentSchedulingSchema) => {
		console.log(data);
	};

	const modalConfirmMethods = useModal()

	return {
		control,
		scheduleOptionWatch,
		handleSubmit: handleSubmit(onSubmit),
		isValid,
		modalConfirmMethods
	};
};
