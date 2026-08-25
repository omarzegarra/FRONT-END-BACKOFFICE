'use client';

import { CustomModal } from '@ui/CustomModal/CustomModal';
import { HeaderFormat, TemplateResponse, TemplateStatus } from '../../interfaces/template.interface';
import { WhatsAppPreview } from '../WhatsAppPreview/WhatsAppPreview';
import { useEscapeKey } from '../../../../hooks/useEscapeKey';

interface Props {
	open: boolean;
	onClose: () => void;
	template: TemplateResponse | null;
}

const STATUS_CONFIG: Record<TemplateStatus, { label: string; color: string }> = {
	PENDING:  { label: 'Pendiente',  color: 'bg-yellow-100 text-yellow-800' },
	APPROVED: { label: 'Aprobada',   color: 'bg-green-100 text-green-800' },
	REJECTED: { label: 'Rechazada',  color: 'bg-red-100 text-red-800' },
	PAUSED:   { label: 'Pausada',    color: 'bg-gray-100 text-gray-700' },
};

const HEADER_FORMAT_CONFIG: Record<HeaderFormat, { label: string; icon: React.ReactNode; color: string }> = {
	TEXT: {
		label: 'Texto',
		color: 'bg-blue-50 text-blue-700 border-blue-200',
		icon: (
			<svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
				<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h7' />
			</svg>
		),
	},
	IMAGE: {
		label: 'Imagen',
		color: 'bg-purple-50 text-purple-700 border-purple-200',
		icon: (
			<svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
				<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2}
					d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' />
			</svg>
		),
	},
	VIDEO: {
		label: 'Video',
		color: 'bg-orange-50 text-orange-700 border-orange-200',
		icon: (
			<svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
				<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2}
					d='M15 10l4.553-2.069A1 1 0 0121 8.882v6.236a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z' />
			</svg>
		),
	},
	DOCUMENT: {
		label: 'Documento',
		color: 'bg-red-50 text-red-700 border-red-200',
		icon: (
			<svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
				<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2}
					d='M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z' />
			</svg>
		),
	},
};

const REJECTION_DESCRIPTIONS: Record<string, string> = {
	INVALID_FORMAT:         'El formato de la plantilla no es válido. Verifica que las variables usen el formato correcto {{1}}, que no haya caracteres prohibidos y que los botones estén bien configurados.',
	ABUSIVE_CONTENT:        'El contenido infringe las políticas de comercio de Meta. Revisa que el mensaje no contenga lenguaje engañoso, amenazas o contenido inapropiado.',
	INCORRECT_CATEGORY:     'La categoría seleccionada no coincide con el contenido de la plantilla. Ajusta la categoría (Marketing y Utilidad) según el propósito real del mensaje.',
	TAG_CONTENT_MISMATCH:   'El contenido no corresponde a la etiqueta o categoría asignada.',
	INVALID_VARIABLE:       'Una o más variables tienen un formato incorrecto. Asegúrate de usar {{1}}, {{2}}, etc., sin espacios ni caracteres especiales dentro de las llaves.',
	PROMOTIONAL:            'El contenido tiene carácter promocional y la plantilla está registrada como Utilidad o Autenticación. Cambia la categoría a Marketing o elimina el contenido promocional.',
	SCAM:                   'El contenido fue detectado como posible fraude o estafa. Revisa que el mensaje no solicite información sensible de forma engañosa.',
	MISMATCHED_CONTENT:     'El contenido no coincide con la categoría declarada.',
	TEMPLATE_FORMAT_ERROR:  'Error de formato en la plantilla. Revisa la estructura general del mensaje.',
	NONE:                   'Meta no proporcionó un motivo específico para el rechazo.',
};

const InfoRow = ({ label, children }: { label: string; children: React.ReactNode }) => (
	<div className='flex flex-col gap-1 pt-3'>
		<span className='text-xs font-semibold text-gray-500 uppercase tracking-wide'>{label}</span>
		<div className='text-sm text-gray-800'>{children}</div>
	</div>
);

export const ModalTemplateStatus = ({ open, onClose, template }: Props) => {
	useEscapeKey(open, onClose);
	if (!template) return null;

	const statusCfg = STATUS_CONFIG[template.estado as TemplateStatus] ?? {
		label: template.estado,
		color: 'bg-gray-100 text-gray-700',
	};

	const headerCfg = template.headerFormat
		? HEADER_FORMAT_CONFIG[template.headerFormat]
		: null;

	return (
		<CustomModal open={open} onClose={onClose} width='80%'>
			<div className='flex flex-col gap-4 mt-4'>
				{/* Header del modal */}
				<div className='flex items-center justify-between pr-8'>
					<h3 className='font-semibold text-2xl text-blue-500'>Detalle de Plantilla</h3>
					<span className={`text-sm font-semibold px-3 py-1 rounded-full ${statusCfg.color}`}>
						{statusCfg.label}
					</span>
				</div>

				<div className='flex gap-8'>
					{/* ── Detalles ── */}
					<div className='flex-1 min-w-0 flex flex-col divide-y divide-gray-100'>
						{template.id && <InfoRow label='ID Meta'>{template.id}</InfoRow>}

						<InfoRow label='Nombre'>
							<span className='font-mono'>{template.nombre}</span>
						</InfoRow>

						<InfoRow label='Categoría'>{template.categoria}</InfoRow>

						<InfoRow label='Idioma'>{template.idioma?.toUpperCase()}</InfoRow>

						{/* Encabezado */}
						{headerCfg && (
							<InfoRow label='Encabezado'>
								<div className='flex flex-col gap-2'>
									<span className={`inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1 rounded-full border w-fit ${headerCfg.color}`}>
										{headerCfg.icon}
										{headerCfg.label}
									</span>

									{template.headerFormat === 'TEXT' && template.encabezado && (
										<span className='text-sm text-gray-700 bg-gray-50 rounded-lg px-3 py-2'>
											{template.encabezado}
										</span>
									)}

									{template.headerFormat !== 'TEXT' && !(template.headerFormat === 'IMAGE' && template.headerEjemploUrl) && (
										<p className='text-xs text-gray-500 bg-gray-50 rounded-lg px-3 py-2'>
											Este encabezado requiere{' '}
											<span className='font-medium'>{headerCfg.label.toLowerCase()}</span>{' '}
											al momento del envío.
										</p>
									)}
								</div>
							</InfoRow>
						)}

						<InfoRow label='Cuerpo del mensaje'>
							<p className='whitespace-pre-wrap bg-gray-50 rounded-lg px-3 py-2 text-gray-800'>
								{template.cuerpo}
							</p>
						</InfoRow>

						{template.piePagina && (
							<InfoRow label='Pie de página'>{template.piePagina}</InfoRow>
						)}

						{template.estado === 'REJECTED' && (
							<InfoRow label='Motivo de rechazo'>
								{template.motivoRechazo ? (
									<div className='flex flex-col gap-2'>
										<span className='bg-red-50 border border-red-200 rounded-lg px-3 py-2 block text-red-700 text-sm font-mono font-semibold'>
											{template.motivoRechazo}
										</span>
										{REJECTION_DESCRIPTIONS[template.motivoRechazo] && (
											<p className='text-sm text-gray-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2'>
												{REJECTION_DESCRIPTIONS[template.motivoRechazo]}
											</p>
										)}
									</div>
								) : (
									<span className='text-gray-400 text-sm italic'>Meta no proporcionó un motivo.</span>
								)}
							</InfoRow>
						)}
					</div>

					{/* ── Vista previa ── */}
					<div className='w-72 shrink-0'>
						<WhatsAppPreview
							headerFormat={template.headerFormat}
							headerText={template.encabezado}
							headerImageUrl={
								template.headerEjemploUrl?.startsWith('http')
									? template.headerEjemploUrl
									: undefined
							}
							cuerpo={template.cuerpo}
							piePagina={template.piePagina}
						/>
					</div>
				</div>

				<div className='flex justify-end mt-2'>
					<button
						onClick={onClose}
						className='px-5 py-2 rounded-lg border border-gray-300 text-sm text-gray-700 hover:bg-gray-50 transition-colors'>
						Cerrar
					</button>
				</div>
			</div>
		</CustomModal>
	);
};
