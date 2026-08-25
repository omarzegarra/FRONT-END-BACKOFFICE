import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomTextarea } from '@ui/Atoms/CustomTextarea/CustomTextarea';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useModalActionsQuestions } from './useModalActionsQuestions';
import { useQuestionsModalStore } from "../../store/useQuestionsModalStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
interface CategoryOption {
	label: string;
	value: number | string;
}

interface Props {
	open?: boolean;
	onClose?: () => void;
	//categoriesOptions?: CategoryOption[];
}

export const ModalActionsQuestions = ({
	onClose,
	open,
}: Props) => {
	const { control, handleSubmit, isValid, isEditable, isNewQuestion } = useModalActionsQuestions();
	const categoriesOptions = useQuestionsModalStore(state => state.currentCategoriesOptions);
	const user = useAuthStore((state) => state.user);
	
	console.log('Editable ', isEditable);

	return (
		<CustomModal open={open} onClose={onClose}>
			<div className='flex flex-col gap-4 w-full'>
				<h3 className='text-blue-600 font-bold text-3xl'>
					{isNewQuestion ? 'Nueva pregunta' : 'Editar pregunta'}
				</h3>

				<form className='space-y-4 w-full' onSubmit={handleSubmit}>
					<CustomInput
						name='question'
						control={control}
						label='Pregunta:'
						width='100%'
						variant='secondary'
						placeholder='Digite la pregunta'
					/>

					<CustomTextarea
						name='answer'
						control={control}
						label='Respuesta:'
						width='100%'
						classNameContainer='space-y-1'
						placeholder='Digite la respuesta'
						classNameTextarea='text-[14px] bg-white h-[100px]'
					/>

					<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
						<CustomSelectForms
							control={control}
							name='isClientOnly'
							label='¿Es pregunta frecuente?:'
							options={[
								{ label: 'Sí', value: 'true' },
								{ label: 'No', value: 'false' },
							]}
							variant='secondary'
							width='100%'
						/>

						<CustomSelectForms
							control={control}
							name='categoryId'
							label='Categoría:'
							options={categoriesOptions.map(cat => ({
								label: cat.label,
								value: String(cat.value),
							}))}
							variant='secondary'
							width='100%'
						/>

						{/* Responsable */}
						<CustomInput
							name='responsible'
							control={control}
							label='Responsable:'
							width='100%'
							variant='secondary'
							disabled
						/>

						{/* Fecha de creación */}
						<CustomDatePicker
							control={control}
							name='date'
							label='Fecha de creación:'
							width='100%'
							disabled
							floatingLabelText={false}
						/>
					</div>

					{/* Botones */}
					<div className={`grid grid-cols-1 gap-y-2 mt-[25px] ${!isEditable ? 'lg:gap-x-6 lg:grid-cols-2' : ''}`}>
						{!isEditable && (
							<CustomButton variant='outline' onClick={onClose}>
								Cancelar
							</CustomButton>
						)}

						<CustomButton type='submit' disabled={!isValid}>
							{isNewQuestion ? 'Crear nueva pregunta' : 'Guardar cambios'}
						</CustomButton>
					</div>
				</form>
			</div>
		</CustomModal>
	);
};
