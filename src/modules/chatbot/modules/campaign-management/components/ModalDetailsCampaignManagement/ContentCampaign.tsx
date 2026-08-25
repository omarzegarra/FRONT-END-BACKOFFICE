import { CampaignResponse } from '../../interfaces/campaign.interface';

interface Props {
	campaign: CampaignResponse;
}

const parseVariables = (raw: string | undefined): Record<string, string> | null => {
	if (!raw) return null;
	try {
		const parsed = JSON.parse(raw);
		if (typeof parsed === 'object' && !Array.isArray(parsed)) return parsed;
		return null;
	} catch {
		return null;
	}
};

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
	<div className='flex items-start justify-between gap-4 py-3.5 border-b border-gray-100 last:border-0'>
		<span className='text-gray-400 shrink-0 text-base'>{label}</span>
		<span className='text-gray-800 text-right text-base'>{children}</span>
	</div>
);

const WhatsAppPreview = ({ children }: { children: React.ReactNode }) => (
	<div className='rounded-xl overflow-hidden border border-gray-200 shadow-sm max-w-sm mx-auto'>
		<div className='bg-[#075e54] px-4 py-3 flex items-center gap-3'>
			<div className='w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center'>
				<svg className='w-5 h-5 text-gray-500' fill='currentColor' viewBox='0 0 24 24'>
					<path d='M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z' />
				</svg>
			</div>
			<div>
				<p className='text-white text-sm font-medium'>Vista previa</p>
				<p className='text-green-200 text-xs'>en línea</p>
			</div>
		</div>
		<div className='p-4 min-h-[120px] flex flex-col justify-end gap-2' style={{ backgroundColor: '#e5ddd5' }}>
			{children}
		</div>
	</div>
);

const MessageBubble = ({ children }: { children: React.ReactNode }) => (
	<div className='flex justify-end'>
		<div
			className='relative rounded-lg px-3 py-2 max-w-[85%] shadow-sm text-sm text-gray-800'
			style={{ backgroundColor: '#dcf8c6' }}>
			{children}
			<span className='block text-right text-[10px] text-gray-400 mt-1'>
				{new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })} ✓✓
			</span>
		</div>
	</div>
);

export const ContentCampaign = ({ campaign }: Props) => {
	const isTemplate = !!campaign.templateNombre;
	const variables = parseVariables(campaign.templateVariables);

	if (isTemplate) {
		return (
			<div className='flex flex-col gap-5 text-sm'>
				<div className='flex flex-col'>
					<Row label='Tipo'>Plantilla de WhatsApp</Row>
					<Row label='Plantilla'>
						<span className='font-medium'>{campaign.templateNombre}</span>
					</Row>
					{variables && Object.keys(variables).length > 0 && (
						<div className='py-2.5 border-b border-gray-100'>
							<span className='text-gray-400 block mb-2'>Variables</span>
							<div className='flex flex-col gap-1'>
								{Object.entries(variables).map(([key, val]) => (
									<div key={key} className='flex items-start gap-2 text-xs'>
										<span className='font-mono text-gray-500 shrink-0'>{`{{${key}}}`}</span>
										<span className='text-gray-700'>{String(val)}</span>
									</div>
								))}
							</div>
						</div>
					)}
				</div>

				<WhatsAppPreview>
					<MessageBubble>
						<p className='font-semibold text-green-700 text-xs mb-1'>
							📋 {campaign.templateNombre}
						</p>
						{variables && Object.keys(variables).length > 0 && (
							<div className='mt-1 border-t border-green-200 pt-1 flex flex-col gap-0.5'>
								{Object.entries(variables).map(([key, val]) => (
									<p key={key} className='text-xs'>
										<span className='font-mono text-gray-500'>{`{{${key}}}`}</span>
										{' → '}
										<span>{String(val)}</span>
									</p>
								))}
							</div>
						)}
					</MessageBubble>
				</WhatsAppPreview>
			</div>
		);
	}

	return (
		<div className='flex flex-col gap-5 text-sm'>
			<div className='flex flex-col'>
				<Row label='Tipo'>Texto libre</Row>
			</div>

			<WhatsAppPreview>
				{campaign.pdfNombre && (
					<MessageBubble>
						<div className='flex items-center gap-2'>
							<div className='w-8 h-10 bg-red-100 rounded flex items-center justify-center shrink-0'>
								<svg className='w-4 h-4 text-red-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
									<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2}
										d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
								</svg>
							</div>
							<div className='flex flex-col min-w-0'>
								<span className='text-xs font-medium text-gray-800 truncate'>{(() => { try { return decodeURIComponent(campaign.pdfNombre); } catch { return campaign.pdfNombre; } })()}</span>
								<span className='text-[10px] text-gray-400'>PDF</span>
							</div>
						</div>
					</MessageBubble>
				)}
				{campaign.textoCuerpo ? (
					<MessageBubble>
						<p className='whitespace-pre-wrap'>{campaign.textoCuerpo}</p>
					</MessageBubble>
				) : (
					<div className='text-center text-xs text-gray-400 py-2'>Sin cuerpo de mensaje</div>
				)}
			</WhatsAppPreview>
		</div>
	);
};
