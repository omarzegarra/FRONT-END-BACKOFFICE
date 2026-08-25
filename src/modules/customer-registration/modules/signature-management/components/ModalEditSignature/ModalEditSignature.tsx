import React from 'react';
import { MessageEditIcon } from '@global/icons';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useModalEditSignature } from './useModalEditSignature';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { ISignatoryCorpFormat } from '../../interfaces/signature-corp-response.interface';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';

interface Props {
	onClose: () => void;
	open: boolean;
	dataModal: ISignatoryCorpFormat;
}

export const ModalEditSignature = ({ onClose, open, dataModal }: Props) => {
	const { control, disabled, handleSubmit, isPending, dataDocumentTypes } =
		useModalEditSignature(dataModal, onClose);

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
						Editar firma
					</h3>
				</div>

				<div className='grid grid-cols-2 gap-4'>
					<CustomSelectForms
						name='docType'
						control={control}
						options={dataDocumentTypes}
						width='100%'
						label='Tipo de Documento:'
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
