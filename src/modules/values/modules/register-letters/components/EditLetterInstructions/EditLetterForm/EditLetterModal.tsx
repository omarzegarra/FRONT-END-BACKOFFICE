import { MessageEditIcon } from '@global/icons';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { useEditLetterModalForm } from './useEditLetterModalForm';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { LetterInstructionMapper } from 'modules/values/interfaces/response/register-letter-instruction.interface';


interface Props {
	onClose: () => void;
	open: boolean;
	data: LetterInstructionMapper;
}

export const EditLetterModal = ({ onClose, open, data }: Props) => {
	const {
		control,
		handleSubmit,
		onSubmit,
		dataCompanyPermission,
		dataCustomers,
		isFetchingCustomers,
		setSeachCustomer,
		isPending,
	} = useEditLetterModalForm({
		data,
		onClose,
	});

	return (
		<CustomModal
			open={open}
			onClose={onClose}>
			<div className='flex items-center justify-center gap-4 mb-[21px] mt-[24px]'>
				<MessageEditIcon sx={{ color: '#292D32', fontSize: '24px' }} />
				<h3 className='modal-title'>
					Carta de instrucción: {data?.letterCode}
				</h3>
			</div>
			<form
				onSubmit={handleSubmit(onSubmit)}
				className='w-full'>
				<div className='space-y-2 lg:space-y-5'>
					<div className='grid grid-cols-1 gap-y-2 lg:grid-cols-2 lg:gap-x-[30px]'>
						<CustomSelectForms
							name='company'
							label='Empresa:'
							options={dataCompanyPermission}
							control={control}
							width='100%'
						/>
						<CustomInput
							isUpperCase
							name='reference'
							label='Referencia:'
							control={control}
							width='100%'
						/>
					</div>
					<div className='grid grid-cols-1 gap-y-2 lg:grid-cols-2 lg:gap-x-[30px]'>
						<CustomSearchInput
							name='customer'
							label='Cliente:'
							options={dataCustomers}
							loading={isFetchingCustomers}
							control={control}
							width='100%'
							onSearch={setSeachCustomer}
							placeholder='Digite el cliente'
						/>
						<CustomInput
							isUpperCase
							name='signedBy'
							label='Firmado por:'
							control={control}
							width='100%'
						/>
					</div>
				</div>
				<div className='grid grid-cols-1 gap-y-2 mt-[30px] lg:gap-x-6 lg:grid-cols-2'>
					<CustomButton
						variant='outline'
						onClick={onClose}
						disabled={isPending}>
						Cancelar
					</CustomButton>
					<CustomButton
						type='submit'
						disabled={isPending}>
						Guardar
					</CustomButton>
				</div>
			</form>
		</CustomModal>
	);
};
