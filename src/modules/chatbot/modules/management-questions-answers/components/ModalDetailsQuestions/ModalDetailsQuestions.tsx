import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useQuestionsModalStore } from '../../store/useQuestionsModalStore';

interface Props {
	open?: boolean;
	onClose?: () => void;
	data?: any;
}

export const ModalDetailsQuestions = ({ onClose, open }: Props) => {
	const { openModal, isOpen, currentQuestion } = useQuestionsModalStore();
	if (!currentQuestion) return null;
	console.log('currentQuestion',currentQuestion);
	return (
		<CustomModal
			open={open ?? isOpen}
			onClose={onClose}>
			<div className='flex flex-col gap-4 w-full text-blue-600'>
				<h3 className='font-bold text-3xl'>Detalle</h3>

				<div className='space-y-4 w-full'>
					<div className='space-y-1'>
						<span className='text-base font-medium block'>Pregunta</span>
						<p>{currentQuestion.question}</p>
					</div>

					<div className='space-y-1'>
						<span className='text-base font-medium block'>Respuesta</span>
						<p>{currentQuestion.answer}</p>
					</div>

					<div className='space-y-4'>
						<div className='flex items-center justify-between text-sm sm:text-base'>
							<span className='font-medium'>¿Es pregunta frecuente?</span>
							<span>{currentQuestion.isFaq ? 'Sí' : 'No'}</span>
						</div>
						<div className='flex items-center justify-between text-sm sm:text-base'>
							<span className='font-medium'>Fecha de creación</span>
							<span>{currentQuestion.date ?? '-'}</span>
						</div>
						<div className='flex items-center justify-between text-sm sm:text-base'>
							<span className='font-medium'>Responsable</span>
							<span>{currentQuestion.createdBy ?? '-'}</span>
						</div>
						<div className='flex items-center justify-between text-sm sm:text-base'>
							<span className='font-medium'>Categoría</span>
							<span>{currentQuestion.category.name ?? '-'}</span>
						</div>
						<div className='flex items-center justify-between text-sm sm:text-base'>
							<span className='font-medium'>Estado</span>
							<span>{currentQuestion.id ? 'Activa' : 'Inactiva'}</span>
						</div>
					</div>
				</div>

				<div className={`grid grid-cols-1 gap-y-2 mt-[25px]`}>
					<CustomButton
						type='button'
						onClick={() => openModal({data: currentQuestion ,editable: true,})}>
						Editar
					</CustomButton>
				</div>
			</div>
		</CustomModal>
	);
};
