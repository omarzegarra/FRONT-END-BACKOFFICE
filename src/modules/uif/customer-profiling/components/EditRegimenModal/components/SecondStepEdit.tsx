import { CheckBlueIcon } from '@global/icons';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomTextarea } from '@ui/Atoms/CustomTextarea/CustomTextarea';
import { useSecondStep } from '../hooks/useSecondStep';

interface Props {
	nextStep?: () => void;
	onClose?: () => void;
}

export const SecondStepEdit = ({ onClose }: Props) => {
	const { control, handleSubmit } = useSecondStep({
		onClose,
	});

	return (
		<form
			className='flex items-center justify-center flex-col gap-3 mt-[24px]'
			onSubmit={handleSubmit}>
			<div className='gap-4 flex items-center justify-center flex-col'>
				<CheckBlueIcon className='text-blue-200 text-[60px]' />

				<p className='text-blue-400'>
					El cliente forma parte del Régimen Reforzado
				</p>
			</div>

			<CustomTextarea
				control={control}
				name='description'
				height='70px'
				placeholder='Descripción'
			/>

			<div className='mt-[25px] w-full'>
				<CustomButton
					type='submit'
					className='w-full'>
					Conforme
				</CustomButton>
			</div>
		</form>
	);
};
