import { WarningIcon } from '@global/icons';

interface Props {
	handleNextStep: () => void;
	handlePrevStep: () => void;
	message: string;
	isPending?: boolean;
	title?: string;
}

export const ConfirmationModal = ({
	handleNextStep,
	handlePrevStep,
	message,
	isPending,
	title,
}: Props) => {
	return (
		<>
			<div className='flex flex-col justify-center items-center pt-5'>
				<WarningIcon className='!text-[60px]' />
				<h3 className='font-medium mt-5 text-sm text-blue-400 lg:text-xl'>
					{title ? title : '¡Importante!'}
				</h3>
			</div>
			<p className='text-blue-400 text-lg font-normal my-[30px] text-center'>
				{message}
			</p>
			<div className='grid grid-cols-1 gap-y-4 lg:grid-cols-2 lg:gap-x-6'>
				<button
					className='rounded-[10px] bg-[#E6E6E6] text-[#667085] font-medium text-base h-[44px] p-2'
					onClick={handlePrevStep}
					disabled={isPending}>
					No, regresar
				</button>
				<button
					className='rounded-[10px] bg-[#44B200] text-white font-medium text-base h-[44px] p-2 disabled:opacity-50'
					onClick={handleNextStep}
					disabled={isPending}>
					Sí, continuar
				</button>
			</div>
		</>
	);
};
