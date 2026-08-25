import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { Control } from 'react-hook-form';

interface Props {
	control: Control<any>;
	handleSubmit: any;
	isValid?: boolean;
	onClose: () => void;
	isOpen: boolean;
	title: string;
	desc: string;
	labelButton: string;
	minEndDate?: string;
	maxEndDate?: string;
}

export const FormDateRangeModal = ({
	control,
	handleSubmit,
	isValid,
	isOpen,
	onClose,
	desc,
	labelButton,
	title,
	minEndDate,
	maxEndDate,
}: Props) => {
	return (
		<CustomModal
			onClose={onClose}
			open={isOpen}>
			<div className='px-5 pt-3 pb-6'>
				<h3 className='text-2xl font-bold text-[#14205B]'>{title}</h3>
				<p className='text-blue-400 mt-2 font-normal text-base'>
					{desc}
				</p>
				<form
					onSubmit={handleSubmit}
					className='mt-5 flex flex-col gap-5'>
					<div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
						<CustomDatePicker
							control={control}
							width='100%'
							name='fromDate'
							label='Desde'
						/>
						<CustomDatePicker
							control={control}
							width='100%'
							name='toDate'
							label='Hasta'
							minDate={minEndDate}
							maxDate={maxEndDate}
						/>
					</div>
					<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
						<CustomButton
							variant='outline'
							sizes='sm'
							type='button'
							className='h-14'
							onClick={onClose}>
							Cancelar
						</CustomButton>
						<CustomButton
							variant='primary'
							sizes='sm'
							type='submit'
							className='h-14'
							disabled={!isValid}>
							{labelButton}
						</CustomButton>
					</div>
				</form>
			</div>
		</CustomModal>
	);
};
