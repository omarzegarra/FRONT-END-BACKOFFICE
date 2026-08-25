import { CampaignResponse } from '../../interfaces/campaign.interface';
import { CustomBadgeStatusCampaign } from '../CustomBadgeStatusCampaign/CustomBadgeStatusCampaign';

interface Props {
	campaign: CampaignResponse;
}

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
	<div className='flex items-start justify-between gap-4 py-3.5 border-b border-gray-100 last:border-0'>
		<span className='text-gray-400 shrink-0 text-base'>{label}</span>
		<span className='text-gray-800 text-right text-base'>{children}</span>
	</div>
);

export const ResumeDetailsCampaign = ({ campaign }: Props) => {
	return (
		<div className='flex flex-col'>

			<div className='flex items-center justify-between gap-4 py-2.5 border-b border-gray-100'>
				<span className='text-gray-400 shrink-0'>Estado</span>
				<CustomBadgeStatusCampaign status={campaign.estado} />
			</div>

			<Row label='ID'>
				<span className='font-mono text-gray-500'>#{campaign.id}</span>
			</Row>

			<Row label='Nombre de la campaña'>
				<span className='font-medium'>{campaign.nombre}</span>
			</Row>

			<Row label='Responsable'>
				{campaign.actualizadoPor ?? campaign.creadoPor ?? '—'}
			</Row>

			<Row label='Fecha y hora de envío'>
				{campaign.fechaEnvio
					? (() => {
						const [d, t] = campaign.fechaEnvio.split('T');
						const [y, m, day] = d.split('-');
						return `${day}/${m}/${y} ${t?.slice(0, 5)}`;
					})()
					: '—'}
			</Row>

			<Row label='Asunto'>
				{campaign.asunto ?? '—'}
			</Row>

			<Row label='Total destinatarios'>
				<span>
					{campaign.totalClientes ?? 0}
					{(campaign.errores ?? 0) > 0 && (
						<span className='text-red-500 text-xs ml-2'>({campaign.errores} con error)</span>
					)}
				</span>
			</Row>

			{['ENVIADO', 'ENVIANDO', 'ERROR_PARCIAL'].includes(campaign.estado) && (
				<Row label='Mensajes enviados'>
					<span>
						{campaign.enviados ?? 0}
						{(campaign.errores ?? 0) > 0 && (
							<span className='text-red-500 text-xs ml-2'>({campaign.errores} con error)</span>
						)}
					</span>
				</Row>
			)}

		</div>
	);
};
