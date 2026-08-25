import { CustomModal } from '@ui/CustomModal/CustomModal';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { IOrderConfirmSummary } from '../../../interfaces/register-orders.interface';
import { ExclamationCircleIcon } from '@heroicons/react/24/outline';

interface IModalConfirmOrderProps {
	isOpen: boolean;
	data: IOrderConfirmSummary;
	onConfirm: () => void;
	onCancel: () => void;
	isLoading: boolean;
}

const ROW_CLASSES = 'flex items-center justify-between px-4 py-3';
const LABEL_CLASSES = 'text-sm text-gray-400';
const VALUE_CLASSES = 'text-sm font-normal text-[#14205B]';

export const ModalConfirmOrder = ({
	isOpen,
	data,
	onConfirm,
	onCancel,
	isLoading,
}: IModalConfirmOrderProps) => {
	if (!data) return null;

	const hasWarnings = (data.warnings ?? []).length > 0;
	const isCompra = data.orderType === 'Compra';

	return (
		<CustomModal open={isOpen} onClose={onCancel} width='480px'>
			<div className='px-3 pt-10 pb-5'>
				{/* Header */}
				<div className='flex flex-col items-center mb-6'>
					<svg width='48' height='48' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg' className='mb-3'>
						<path d='M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2Z' stroke='#1164E7' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'/>
						<path d='M14 2V8H20' stroke='#1164E7' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'/>
						<path d='M16 13H8' stroke='#1164E7' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'/>
						<path d='M16 17H8' stroke='#1164E7' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'/>
						<path d='M10 9H8' stroke='#1164E7' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'/>
					</svg>
					<h3 className='text-xl font-medium text-[#14205B]'>¿Confirmar orden?</h3>
				</div>

				{/* Tabla de resumen */}
				<div className='border border-gray-100 rounded-lg overflow-hidden divide-y divide-gray-100/40'>
					<div className={ROW_CLASSES}>
						<span className={LABEL_CLASSES}>Tipo de orden</span>
						<span className={`px-3 py-1 rounded-full text-xs font-medium ${
							isCompra
								? 'bg-green-200 text-green-500'
								: 'bg-red-200 text-red-500'
						}`}>
							{data.orderType}
						</span>
					</div>
					<div className={ROW_CLASSES}>
						<span className={LABEL_CLASSES}>Nemónico</span>
						<span className={VALUE_CLASSES}>{data.symbol}</span>
					</div>
					<div className={ROW_CLASSES}>
						<span className={LABEL_CLASSES}>Cantidad</span>
						<span className={VALUE_CLASSES}>{data.quantity}</span>
					</div>
					<div className={ROW_CLASSES}>
						<span className={LABEL_CLASSES}>{data.priceLabel}</span>
						<span className={VALUE_CLASSES}>{data.priceValue}</span>
					</div>
					<div className={ROW_CLASSES}>
						<span className={LABEL_CLASSES}>Bróker</span>
						<span className={VALUE_CLASSES}>{data.broker}</span>
					</div>
					<div className={ROW_CLASSES}>
						<span className={LABEL_CLASSES}>Vigencia</span>
						<span className={VALUE_CLASSES}>{data.vigencia}</span>
					</div>
				</div>

				{/* Advertencias (SBI-197/198) */}
				{hasWarnings && (
					<div className='mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg'>
						<div className='flex items-center gap-1.5 mb-2'>
							<ExclamationCircleIcon className='w-4 h-4 text-yellow-600 shrink-0' />
							<p className='text-sm font-semibold text-yellow-800'>Revisar antes de continuar</p>
						</div>
						<ul className='list-disc list-inside space-y-1'>
							{data.warnings!.map((w, i) => (
								<li key={i} className='text-sm text-yellow-700'>{w}</li>
							))}
						</ul>
					</div>
				)}

				{/* Footer */}
				<div className='grid grid-cols-2 gap-4 mt-6'>
					<CustomButton
						variant='outline'
						sizes='sm'
						type='button'
						className='h-14'
						onClick={onCancel}
						disabled={isLoading}>
						Cancelar
					</CustomButton>
					<CustomButton
						variant={isCompra ? 'green' : 'danger'}
						sizes='sm'
						type='button'
						className='h-14'
						style={isCompra ? { backgroundColor: '#16B364', borderColor: '#16B364' } : undefined}
						onClick={onConfirm}
						disabled={isLoading}>
						{isLoading ? 'Enviando...' : `Confirmar ${data.orderType}`}
					</CustomButton>
				</div>
			</div>
		</CustomModal>
	);
};
