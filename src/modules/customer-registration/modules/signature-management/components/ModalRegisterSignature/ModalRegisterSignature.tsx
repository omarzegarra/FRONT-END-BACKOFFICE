import { MessageEditIcon } from '@global/icons';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useModalRegisterSignature } from './useModalRegisterSignature';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { ISelectOptionGlobal } from '@global/interface/select.interface';

interface Props {
	onClose: () => void;
	open: boolean;
	dataCompanyPermission: ISelectOptionGlobal[];
}

export const ModalRegisterSignature = ({
	onClose,
	open,
	dataCompanyPermission,
}: Props) => {
	const { control, handleSubmit, disabled, isPending, dataDocumentTypes } =
		useModalRegisterSignature({
			onClose,
		});

	return (
		<CustomModal
			open={open}
			onClose={onClose}>
			<form
				className='flex flex-col gap-4'
				onSubmit={handleSubmit}>
				<div className='flex items-center justify-center gap-x-5 mb-[21px] mt-[24px]'>
					<MessageEditIcon sx={{ color: '#292D32', fontSize: '24px' }} />
					<h3 className='modal-title'>
						Crear firma
					</h3>
				</div>

				<div className='grid grid-cols-2 gap-4'>
					<CustomSelectForms
						name='company'
						control={control}
						options={dataCompanyPermission}
						label='Empresa:'
						width='100%'
					/>

					<CustomSelectForms
						name='docType'
						control={control}
						label='Tipo de Documento:'
						options={dataDocumentTypes}
						width='100%'
					/>

					<CustomInput
						name='docNumber'
						control={control}
						label='Nro. de Documento:'
						width='100%'
						placeholder='Digite el nro. de documento'
					/>

					<CustomInput
						name='name'
						control={control}
						label='Nombres:'
						width='100%'
						placeholder='Digite los nombres'
					/>

					<CustomInput
						name='charge'
						control={control}
						label='Cargo:'
						width='100%'
						placeholder='Digite el cargo'
					/>

					<CustomInput
						name='email'
						control={control}
						label='Email:'
						width='100%'
						placeholder='Digite el email'
					/>
				</div>

				<div className='grid grid-cols-1 gap-y-2 mt-[25px] lg:gap-x-6 lg:grid-cols-2'>
					<CustomButton
						variant='outline'
						onClick={onClose}
						disabled={isPending}>
						Cancelar
					</CustomButton>
					<CustomButton
						type='submit'
						disabled={disabled}>
						Guardar
					</CustomButton>
				</div>
			</form>
		</CustomModal>
	);
};
