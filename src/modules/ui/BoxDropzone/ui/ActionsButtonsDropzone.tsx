import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';

interface ActionButtonsProps {
	onClose: () => void;
	nextStep: (files?: File[]) => void;
	files: File[];
	isAllCompleted: boolean;
	isPending: boolean;
	variant?: 'default' | 'primary';
	hasSkipButton: boolean;
}

export const ActionButtonsDropzone = ({
	onClose,
	nextStep,
	files,
	isAllCompleted,
	isPending,
	hasSkipButton,
}: ActionButtonsProps) => {
	return (
		<div className='flex flex-col gap-4 mt-5'>
			{hasSkipButton && (
				<div className='space-x-2 text-blue-400'>
					<span>Deseo saltar este paso</span>
					<span
						className='font-medium underline cursor-pointer'
						onClick={() => nextStep()}>
						Saltar este paso
					</span>
				</div>
			)}

			<div className='grid grid-cols-1 gap-y-[10px] gap-x-[23px] lg:grid-cols-2'>
				<CustomButton
					variant='outline'
					onClick={onClose}
					disabled={isPending}>
					Cancelar
				</CustomButton>
				<CustomButton
					onClick={() => nextStep(files)}
					disabled={!isAllCompleted || isPending}>
					Guardar
				</CustomButton>
			</div>
		</div>
	);
};
