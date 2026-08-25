import { cn } from '@global/utils/mergeClasses';
import { CircularProgress, Tab, Tabs } from '@mui/material';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useState } from 'react';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { ResumeDetailsCampaign } from './ResumeDetailsCampaign';
import { ContentCampaign } from './ContentCampaign';
import { CampaignResponse } from '../../interfaces/campaign.interface';
import { useEscapeKey } from '../../../../hooks/useEscapeKey';
import { sendTestCampaign } from '../../services/campaign-management.service';

interface Props {
	open: boolean;
	onClose: () => void;
	campaign: CampaignResponse;
}

const TABS = ['Detalle', 'Contenido', 'Prueba'];

type TestState = 'idle' | 'sending' | 'ok' | 'error';


const mensajeErrorAmigable = (raw: string): string => {
	const r = raw.toLowerCase();
	if (r.includes('phone') || r.includes('número') || r.includes('telefono') ||
		r.includes('#100') || r.includes('#131030') || r.includes('#131026') ||
		r.includes('recipient') || r.includes('not valid') || r.includes('invalid')) {
		return 'El número de teléfono no es válido o no está registrado en WhatsApp. Verifica que incluya el código de país (ej: 51987654321).';
	}
	if (r.includes('param') || r.includes('#132000')) {
		return 'El mensaje no se pudo enviar porque los valores de las variables no coinciden con la plantilla.';
	}
	if (r.includes('template') || r.includes('plantilla')) {
		return 'Error con la plantilla del mensaje. Verifica que esté aprobada en Meta.';
	}
	return 'No se pudo enviar el mensaje de prueba. Intenta nuevamente o verifica la conexión con Meta.';
};

const TestSendPanel = ({ campaign }: { campaign: CampaignResponse }) => {
	const isTemplate = campaign.tipoContenido === 'PLANTILLA';
	const tokenNames = isTemplate && campaign.templateVariables
		? campaign.templateVariables.split(',').map(v => v.trim()).filter(Boolean)
		: [];

	const [telefono, setTelefono] = useState<string | undefined>(undefined);
	const [touched, setTouched] = useState(false);
	const [state, setState] = useState<TestState>('idle');
	const [errorMsg, setErrorMsg] = useState('');
	const [varValues, setVarValues] = useState<string[]>(() =>
		tokenNames.map((_, i) => `Prueba${i + 1}`)
	);

	const updateVar = (i: number, val: string) =>
		setVarValues(prev => prev.map((v, idx) => idx === i ? val : v));

	const digits = (telefono ?? '').replace(/\D/g, '');
	const phoneError = touched && digits.length > 0 && digits.length < 10
		? 'Número incompleto. Asegúrate de incluir el código de país y el número completo.'
		: null;
	const canSend = !!telefono && digits.length >= 10;

	const handleSend = async () => {
		setTouched(true);
		if (!canSend) return;
		setState('sending');
		setErrorMsg('');
		try {
			const result = await sendTestCampaign(campaign.id, digits, tokenNames.length > 0 ? varValues : undefined);
			if (!result.success) throw new Error(result.message ?? '');
			setState('ok');
		} catch (err: any) {
			setErrorMsg(mensajeErrorAmigable(err?.message ?? ''));
			setState('error');
		}
	};

	return (
		<div className='flex flex-col gap-5 py-2'>
			<div className='bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-700'>
				Envía un mensaje de prueba a un número real para verificar que la conexión con Meta esté activa y el contenido se muestre correctamente.
			</div>

			<div className='flex flex-col gap-1'>
				<label className='text-sm font-medium text-gray-700'>
					Número de teléfono <span className='text-red-500'>*</span>
				</label>
				<PhoneInput
					defaultCountry='PE'
					international
					value={telefono}
					onChange={(val) => { setTelefono(val); setState('idle'); setTouched(true); }}
					className={`h-[42px] px-3 rounded-lg border text-sm [&_.PhoneInputInput]:text-gray-900 [&_.PhoneInputInput]:bg-transparent [&_.PhoneInputInput]:outline-none [&_.PhoneInputInput]:w-full [&_.PhoneInputCountrySelect]:text-gray-900 [&_.PhoneInputCountrySelect]:bg-white [&_.PhoneInputCountrySelectArrow]:text-gray-600 ${phoneError ? 'border-red-400' : 'border-gray-300'}`}
				/>
				{phoneError
					? <span className='text-xs text-red-500'>{phoneError}</span>
					: <span className='text-xs text-gray-400'>Selecciona el código de país e ingresa el número completo.</span>
				}
			</div>

			{tokenNames.length > 0 && (
				<div className='flex flex-col gap-2'>
					<label className='text-sm font-medium text-gray-700'>
						Variables de la plantilla
					</label>
					{tokenNames.map((name, i) => (
						<div key={i} className='flex items-center gap-2'>
							<span className='text-xs font-mono text-gray-500 shrink-0 bg-gray-100 px-2 py-1 rounded w-10 text-center'>
								{`{{${i + 1}}}`}
							</span>
							<span className='text-xs text-gray-400 shrink-0 w-32 truncate' title={name}>{name}</span>
							<input
								value={varValues[i] ?? ''}
								onChange={e => updateVar(i, e.target.value)}
								className='flex-1 border border-gray-300 rounded-lg px-3 py-1.5 text-sm text-gray-900 focus:outline-none focus:border-blue-400'
								placeholder={`Valor de prueba para ${name}`}
							/>
						</div>
					))}
				</div>
			)}

			{state === 'ok' && (
				<div className='flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-4 py-3 text-sm text-green-700'>
					<svg className='w-5 h-5 shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
						<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
					</svg>
					Mensaje de prueba enviado correctamente.
				</div>
			)}

			{state === 'error' && (
				<div className='flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700'>
					<svg className='w-5 h-5 shrink-0 mt-0.5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
						<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
					</svg>
					<span>{errorMsg || 'No se pudo enviar el mensaje. Verifica la conexión con Meta.'}</span>
				</div>
			)}

			<button
				type='button'
				onClick={handleSend}
				disabled={state === 'sending' || !canSend}
				className='self-start px-5 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2'>
				{state === 'sending' && <CircularProgress size={16} sx={{ color: 'white' }} />}
				{state === 'sending' ? 'Enviando...' : 'Enviar prueba'}
			</button>
		</div>
	);
};

export const ModalDetailsCampaignManagement = ({ onClose, open, campaign }: Props) => {
	useEscapeKey(open, onClose);
	const [value, setValue] = useState(0);

	const handleClose = () => {
		setValue(0);
		onClose();
	};

	return (
		<CustomModal
			open={open}
			onClose={handleClose}>
			<div className='flex flex-col mb-4 mt-5 gap-4'>
				<div className='flex items-center justify-between pr-8'>
					<h3 className='font-medium text-2xl text-blue-400'>
						{campaign.nombre}
					</h3>
				</div>

				<Tabs
					value={value}
					onChange={(_, newValue) => setValue(newValue)}
					className='w-full bg-[#E8E9EF] rounded-full py-1 px-2'
					variant='scrollable'
					scrollButtons='auto'
					TabIndicatorProps={{ style: { display: 'none' } }}>
					{TABS.map((label, index) => (
						<Tab
							key={label}
							label={label}
							className={cn(
								'[@media(min-width:400px)]:flex-1 rounded-full text-xs sm:text-sm transition-colors text-blue-600',
								value === index ? 'bg-white' : 'bg-transparent',
							)}
						/>
					))}
				</Tabs>
			</div>

			<div className='w-full overflow-y-auto' style={{ height: '360px' }}>
				{value === 0 && <ResumeDetailsCampaign campaign={campaign} />}
				{value === 1 && <ContentCampaign campaign={campaign} />}
				{value === 2 && <TestSendPanel campaign={campaign} />}
			</div>
		</CustomModal>
	);
};
