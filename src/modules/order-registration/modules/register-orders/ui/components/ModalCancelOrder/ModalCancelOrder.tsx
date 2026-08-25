import { WarningIcon } from '@global/icons';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useModalCancelOrder } from './useModalCancelOrder';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { ExclamationCircleIcon } from '@heroicons/react/24/outline';

interface IModalCacnelOrderProps {
	isOpen: boolean;
	onClose: () => void;
}

// Figma "HU - Anular orden" (2026-07-30) — mismo lenguaje visual que la alerta de "Transmisión
// desactivada" (ícono/tamaños/márgenes calcados de ahí para consistencia entre ambos modales de
// alerta simples). Motivo pasa a ser obligatorio (antes no existía este campo, ver
// useModalCancelOrder.ts — migración al endpoint v1).
//
// HU-5 (PYMS-1714 §3.4, 2026-08-17): bloque "Revisar antes de continuar" con las advertencias de
// mercado del PREVIEW (mismo estilo que ModalConfirmOrder.tsx) — no bloqueante, un solo modal
// (sin pantalla de preview separada, ver useModalCancelOrder.ts).
export const ModalCancelOrder = ({
	isOpen,
	onClose,
}: IModalCacnelOrderProps) => {
	const {
		control,
		onSubmit,
		motivosAnulacionList,
		isFetchingMotivosAnulacion,
		isMotivoSelected,
		advertencias,
	} = useModalCancelOrder(isOpen, onClose);

	return (
		<CustomModal
			onClose={onClose}
			open={isOpen}
			width='480px'>
			<form
				onSubmit={onSubmit}
				className='px-5 pt-3 pb-6 flex flex-col items-center text-center gap-3'>
				<WarningIcon sx={{ fontSize: 64 }} className='mt-4' />
				<h3 className='text-xl font-bold text-[#14205B]'>
					¿Estás seguro de que deseas anular la orden?
				</h3>
				<p className='text-sm text-gray-500'>
					Esta acción no se puede deshacer. El elemento se anulará permanentemente.
				</p>
				<div className='w-full text-left'>
					<CustomSelectForms
						control={control}
						name='motivoAnulacionId'
						options={motivosAnulacionList}
						width='100%'
						label='Motivo'
						variant='secondary'
						isLoading={isFetchingMotivosAnulacion}
					/>
				</div>
				{advertencias.length > 0 && (
					<div className='w-full mt-1 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-left'>
						<div className='flex items-center gap-1.5 mb-2'>
							<ExclamationCircleIcon className='w-4 h-4 text-yellow-600 shrink-0' />
							<p className='text-sm font-semibold text-yellow-800'>Revisar antes de continuar</p>
						</div>
						<ul className='list-disc list-inside space-y-1'>
							{advertencias.map((advertencia, i) => (
								<li key={i} className='text-sm text-yellow-700'>{advertencia.mensaje}</li>
							))}
						</ul>
					</div>
				)}
				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-3'>
					<CustomButton
						type='button'
						variant='outline'
						className='h-14'
						onClick={onClose}>
						Cancelar
					</CustomButton>
					<CustomButton
						type='submit'
						variant='primary'
						className='h-14'
						disabled={!isMotivoSelected}>
						Anular orden
					</CustomButton>
				</div>
			</form>
		</CustomModal>
	);
};
