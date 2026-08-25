import { Skeleton } from '@mui/material';

interface Props {
	montoNegociadoSoles: number;
	montoNegociadoDolares: number;
	operacionesEjecutadas: number;
	isLoading: boolean;
}

const formatMonto = (value: number) =>
	value.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const CARDS_ACCENT = {
	soles:   { bar: '#14205B', iconBg: '#E7F0FD', iconColor: '#14205B' },
	dolares: { bar: '#12AC59', iconBg: '#E7F7EE', iconColor: '#12AC59' },
	ops:     { bar: '#1164E7', iconBg: '#E7F0FD', iconColor: '#1164E7' },
};

const CardShell = ({
	accent,
	icon,
	label,
	value,
	isLoading,
}: {
	accent: { bar: string; iconBg: string; iconColor: string };
	icon: React.ReactNode;
	label: string;
	value: React.ReactNode;
	isLoading: boolean;
}) => (
	<div
		className='flex flex-1 items-center gap-4 bg-white rounded-[10px] px-5 py-4 border-l-4'
		style={{ borderColor: accent.bar }}>
		<div
			className='flex items-center justify-center w-11 h-11 rounded-[10px] shrink-0'
			style={{ backgroundColor: accent.iconBg, color: accent.iconColor }}>
			{icon}
		</div>
		<div className='flex flex-col gap-0.5'>
			<span className='text-sm text-gray-500'>{label}</span>
			{isLoading ? (
				<Skeleton variant='text' width={120} height={28} />
			) : (
				<span className='text-xl font-bold text-[#14205B]'>{value}</span>
			)}
		</div>
	</div>
);

export const VisorResumenCards = ({
	montoNegociadoSoles,
	montoNegociadoDolares,
	operacionesEjecutadas,
	isLoading,
}: Props) => {
	return (
		<div className='flex flex-wrap gap-4'>
			<CardShell
				accent={CARDS_ACCENT.soles}
				label='Monto negociado soles'
				value={`S/ ${formatMonto(montoNegociadoSoles)}`}
				isLoading={isLoading}
				icon={
					<svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 640 640">
						<path d="M0 0h640v640H0z" fill="none" />
						<path fill="currentColor" d="M64 483.6V173.5c0-23.2 24.1-38.6 46.3-32C198 167.7 260 147 322.4 126.2c64.5-21.5 129.4-43.1 223.3-13.1c18.5 5.9 30.3 23.8 30.3 43.3v310.1c0 23.2-24.1 38.6-46.2 32c-87.7-26.2-149.8-5.5-212.1 15.3c-64.5 21.5-129.4 43.1-223.3 13.1c-18.5-5.9-30.3-23.8-30.3-43.3zM400 320c0-53-35.8-96-80-96s-80 43-80 96s35.8 96 80 96s80-43 80-96M184 477.6c4.4 0 7.9-3.8 7.2-8.1c-4.6-27.8-27-49.5-55.2-53c-4.4-.5-8 3.1-8 7.5v39.9c0 3.6 2.4 6.8 6 7.7c17.9 4.2 34.3 6.1 50 6.1zm318.5-51.1c5 .8 9.5-3 9.5-8v-42.6c0-4.4-3.6-8.1-8-7.5c-25.2 3.1-45.9 20.9-53.2 44.6c-1.4 4.7 2.3 9.1 7.2 9.2c14.2.4 29 1.7 44.4 4.3zM512 216v-39.9c0-3.6-2.5-6.8-6-7.7c-17.9-4.2-34.3-6.1-50-6.1c-4.4 0-7.9 3.8-7.2 8.1c4.6 27.8 27 49.5 55.2 53c4.4.5 8-3.1 8-7.5zm-322.8 10.9c1.4-4.7-2.3-9.1-7.2-9.2c-14.2-.4-29-1.7-44.4-4.3c-5-.8-9.5 3-9.5 8L128 264c0 4.4 3.6 8.1 8 7.5c25.2-3.1 45.9-20.9 53.2-44.6" />
					</svg>
				}
			/>
			<CardShell
				accent={CARDS_ACCENT.dolares}
				label='Monto negociado dólares'
				value={`$ ${formatMonto(montoNegociadoDolares)}`}
				isLoading={isLoading}
				icon={
					<svg xmlns="http://www.w3.org/2000/svg" width="2em" height="2em" viewBox="0 0 80 80">
					  <path d="M0 0h80v80H0z" fill="none" />
					  <path fill="currentColor" d="m35.648 38.36l.803-2.89zm5.152 1.432l.856-2.876l-.053-.015zm4.29 1.277l.857-2.876zM31 49.583a3 3 0 0 0-6 0zm17.2-19.166a3 3 0 0 0 6 0zM37 20a3 3 0 1 0 6 0zm6-4a3 3 0 1 0-6 0zm-6 48a3 3 0 1 0 6 0zm6-4a3 3 0 1 0-6 0zm-1.8-43h-3.05v6h3.05zM38 63h4.334v-6H38zm-3.155-21.749l5.152 1.431l1.606-5.78l-5.152-1.432zm5.1 1.416l4.29 1.277l1.712-5.75l-4.291-1.278zM31 50v-.417h-6V50zm17.2-20v.417h6V30zM55 50.334a12.67 12.67 0 0 0-9.053-12.14l-1.712 5.75A6.67 6.67 0 0 1 49 50.334zM25.8 29.35a12.35 12.35 0 0 0 9.045 11.9l1.606-5.781a6.35 6.35 0 0 1-4.651-6.12zM42.334 63C49.329 63 55 57.329 55 50.334h-6A6.666 6.666 0 0 1 42.334 57zM38 57a7 7 0 0 1-7-7h-6c0 7.18 5.82 13 13 13zm3.2-34a7 7 0 0 1 7 7h6c0-7.18-5.82-13-13-13zm-3.05-6c-6.82 0-12.35 5.53-12.35 12.35h6A6.35 6.35 0 0 1 38.15 23zM43 20v-4h-6v4zm0 44v-4h-6v4z" />
					</svg>
				}
			/>
			<CardShell
				accent={CARDS_ACCENT.ops}
				label='Operaciones ejecutadas'
				value={operacionesEjecutadas.toLocaleString('es-PE')}
				isLoading={isLoading}
				icon={
					<svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 24 24">
					  <path d="M0 0h24v24H0z" fill="none" />
					  <path fill="currentColor" d="M4 2H2v19c0 .55.45 1 1 1h19v-2H4z" />
					  <path fill="currentColor" d="M15.4 12.8c.4.3.96.26 1.31-.09l5-5L20.3 6.3l-4.39 4.39l-3.31-2.48c-.4-.3-.96-.26-1.31.09l-6 6l1.41 1.41l5.39-5.39z" />
					</svg>
				}
			/>
		</div>
	);
};
