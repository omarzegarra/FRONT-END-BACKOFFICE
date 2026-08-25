interface Props {
	status: string;
}

const STATUS_MAP: Record<string, { label: string; className: string }> = {
	BORRADOR:  { label: 'Borrador',   className: 'bg-gray-100 text-gray-600' },
	PENDIENTE: { label: 'Borrador',   className: 'bg-gray-100 text-gray-600' },
	ENVIANDO:  { label: 'En proceso', className: 'bg-yellow-100 text-yellow-700' },
	ENVIADO:   { label: 'Enviado',    className: 'bg-green-100 text-green-700' },
};

export const CustomBadgeStatusCampaign = ({ status }: Props) => {
	const cfg = STATUS_MAP[status] ?? { label: status, className: 'bg-gray-100 text-gray-600' };

	return (
		<div className={`w-fit px-4 py-1.5 rounded-md text-sm font-medium ${cfg.className}`}>
			{cfg.label}
		</div>
	);
};
