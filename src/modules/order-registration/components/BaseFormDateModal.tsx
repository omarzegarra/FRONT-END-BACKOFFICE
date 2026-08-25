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
	labelButton?: string;
	actionsButton?: React.ReactNode;
	minEndDate?: string;
	maxEndDate?: string;
}

export const BaseFormDateModal = ({
	control,
	handleSubmit,
	isValid,
	isOpen,
	onClose,
	desc,
	labelButton,
	title,
	actionsButton,
	minEndDate,
	maxEndDate
}: Props) => {
	return (
		<CustomModal
			onClose={onClose}
			open={isOpen}>
			<h3 className='modal-title'>{title}</h3>
			<p className='text-blue-400 mt-2 font-normal text-base'>
				{desc}
			</p>
			<form
				onSubmit={handleSubmit}
				className='grid grid-cols-1 gap-4 mt-4 sm:grid-cols-2'>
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
				{
					actionsButton ? actionsButton : (
						<CustomButton
							variant='primary'
							sizes='sm'
							type='submit'
							className='h-14 sm:col-span-2'
							disabled={!isValid}>
							{labelButton}
						</CustomButton>
					)
				}
			</form>
		</CustomModal>
	);
};
