import { IModalPropsComponent } from '@global/interface/modals.interface';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useModalDigitalOrder } from './useModalDigitalOrder';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { BoxDropzoneController } from '@ui/BoxDropzoneController/BoxDropzoneController';
import { FormProvider } from 'react-hook-form';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';

export const ModalDigitalOrder = ({ onClose, open }: IModalPropsComponent) => {
	const {
		control,
		isValid,
		onSubmit,
		formDigitalOrder,
		clientsListMancomunado,
		hasClientRepWatch,
	} = useModalDigitalOrder();

	return (
		<CustomModal
			onClose={onClose}
			open={open}>
			<FormProvider {...formDigitalOrder}>
				<h3 className='modal-title mb-6'>Orden digitada por confirmar</h3>
				<form
					onSubmit={onSubmit}
					className='flex flex-col'>
					<CustomInput
						control={control}
						name='principal'
						label='Comitente'
						variant='secondary'
						width='100%'
						disabled
						hasValidation
					/>
					<CustomInput
						control={control}
						name='officer'
						label='Funcionario'
						variant='secondary'
						width='100%'
						disabled
						hasValidation
					/>

					{!hasClientRepWatch ? (
						<CustomSelectForms
							control={control}
							name='nameOrder'
							variant='secondary'
							width='100%'
							options={clientsListMancomunado}
							label='¿Quién dió la orden?'
							containerClassName='mb-6'
						/>
					) : (
						<>
						{/* <CustomSelectForms
							control={control}
							name='nameOrder'
							variant='secondary'
							width='100%'
							options={clientsListMancomunado}
							label='¿Quién dió la orden?'
							containerClassName='mb-6'
						/> */}
						<CustomInput
						 	control={control}
						 	name='nameOrder'
						 	label='¿Quién dió la orden?'
						 	variant='secondary'
						 	width='100%'
						 	disabled
						 	hasValidation
						/>
						</>
					)}

					<BoxDropzoneController
						maxFiles={5}
						name='files'
						accept='pdf'
						variant='secondary'
					/>
					<div className='grid gird-cols-1 md:grid-cols-2 gap-5 mt-4'>
						<CustomButton
							type='button'
							onClick={onClose}
							variant='outline'>
							Cancelar
						</CustomButton>
						<CustomButton
							type='submit'
							disabled={!isValid}
							variant='primary'>
							Continuar
						</CustomButton>
					</div>
				</form>
			</FormProvider>
		</CustomModal>
	);
};
