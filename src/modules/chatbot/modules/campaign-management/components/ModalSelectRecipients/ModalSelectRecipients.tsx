import { CircularProgress } from '@mui/material';
import { useEscapeKey } from '../../../../hooks/useEscapeKey';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { DataRecipientsMainContainer } from 'modules/chatbot/modules/data-recipients/components/DataRecipientsContainer';
import { CampaignClientAddRequest } from '../../interfaces/campaign.interface';

interface Props {
	open: boolean;
	onClose: () => void;
	onAdd: (clients: CampaignClientAddRequest[]) => void;
	isPending: boolean;
}

export const ModalSelectRecipients = ({ open, onClose, onAdd, isPending }: Props) => {
	useEscapeKey(open, onClose);
	const handleContinue = (selected: any[]) => {
		const clients: CampaignClientAddRequest[] = selected.map((row) => ({
			codigoCliente: row.documentNumber ?? row.codigoCliente ?? '',
			nombreCliente: row.client ?? row.nombreCliente ?? '',
			telefono: row.phone ?? row.telefono ?? '',
		}));
		onAdd(clients);
	};

	return (
		<CustomModal open={open} onClose={onClose}>
			<div className='flex flex-col gap-4 mt-4'>
				<div>
					<h3 className='font-medium text-2xl text-blue-400'>
						Agregar destinatarios
					</h3>
					<p className='text-sm text-gray-500 mt-1'>
						Busca y selecciona los clientes que recibirán esta campaña por WhatsApp.
					</p>
				</div>

				{isPending ? (
					<div className='flex items-center justify-center py-10 gap-3'>
						<CircularProgress size={28} />
						<span className='text-sm text-gray-500'>Agregando destinatarios...</span>
					</div>
				) : (
					<DataRecipientsMainContainer onContinue={handleContinue} />
				)}
			</div>
		</CustomModal>
	);
};
