import { FormDateRangeModal } from 'modules/order-registration/components/FormDateRangeModal';
import React from 'react';
import { useModalDownloadHistory } from './useModalDownloadHistory';

interface Props {
	isOpen: boolean;
	onClose: () => void;
}

export const ModalDownloadHistory = ({ isOpen, onClose }: Props) => {
	const { control, handleSubmit,isValid } = useModalDownloadHistory(onClose);

	return (
		<FormDateRangeModal
			isOpen={isOpen}
			control={control}
			handleSubmit={handleSubmit}
			isValid={isValid}
			onClose={onClose}
			labelButton='Exportar'
			title='Descargar histórico'
			desc='Seleccione el rango de fechas de emisión a consultar:'
		/>
	);
};
