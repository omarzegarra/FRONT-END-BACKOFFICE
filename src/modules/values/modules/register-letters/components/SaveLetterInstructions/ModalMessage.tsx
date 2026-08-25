import { QuestionIcon } from '@global/icons';
import { CustomModal } from '@ui/CustomModal/CustomModal';

interface Props {
	open: boolean;
	onSuccess: () => void;
	closeModal: () => void;
}

export const ModalMessage = ({ open, closeModal, onSuccess }: Props) => {
	return (
		<CustomModal
			open={open}
			onClose={closeModal}>
			<div className='flex flex-col items-center text-blue-400 mt-[10px]'>
				<QuestionIcon className='text-[#F6BC2F] text-[50px]' />
				<h3 className='font-bold text-xl mt-5'>¡Importante!</h3>
				<p className='text-lg font-normal text-center my-10'>
					Se agregará una nueva carta instrucción. ¿Estás seguro de continuar?
				</p>
				<div className='grid grid-cols-1 lg:grid-cols-2 gap-4 w-full'>
					<button
						className='rounded-[10px] bg-[#E6E6E6] text-[#667085] font-medium text-base py-2 px-2 h-[44px]'
						onClick={closeModal}>
						No, regresar
					</button>
					<button
						className='rounded-[10px] bg-[#44B200] text-white font-medium text-base py-2 px-2 h-[44px]'
						onClick={onSuccess}
						type='submit'>
						Sí, continuar
					</button>
				</div>
			</div>
		</CustomModal>
	);
};
