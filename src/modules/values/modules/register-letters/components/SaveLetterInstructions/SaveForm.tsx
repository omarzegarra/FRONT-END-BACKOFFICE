'use client';

import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useSaveForm } from './useSaveForm';
import { TaskSquareIcon } from '@global/icons';
import { ModalMessage } from './ModalMessage';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
export const SaveForm = () => {
	const {
		control,
		handleSubmit,
		onSubmit,
		dataCompanyPermission,
		messageNewLetter: isOpenMessageNewLetter,
		handleCloseMessageNewLetter,
		handleOpenMessageNewLetter,
		isFetchingCustomers,
		isValidForm,
		dataCustomers,
		setSeachCustomer,
	} = useSaveForm();

	return (
		<>
			<div className='bg-white rounded-[10px] w-full'>
				<form className='px-[15px] py-4 lg:px-[26px]'>
					<div className='grid grid-cols-1 gap-x-[10px] gap-y-6 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-3'>
						<ModalMessage
							onSuccess={() => handleSubmit(onSubmit)()}
							open={isOpenMessageNewLetter}
							closeModal={handleCloseMessageNewLetter}
						/>
						<CustomSelectForms
							name='company'
							label='Empresa:'
							options={dataCompanyPermission}
							control={control}
							width='100%'
						/>
						<CustomInput
							name='reference'
							label='Referencia:'
							isUpperCase
							control={control}
							width='100%'
						/>
						<CustomSearchInput
							name='customer'
							label='Cliente:'
							options={dataCustomers}
							control={control}
							width='100%'
							onSearch={setSeachCustomer}
							loading={isFetchingCustomers}
							placeholder='Digite el cliente'
						/>
						<CustomInput
							name='signedBy'
							isUpperCase
							label='Firmado por:'
							control={control}
							width='100%'
						/>
					</div>
					<button
						type='button'
						onClick={handleOpenMessageNewLetter}
						disabled={isValidForm}
						className='btn-blue mx-auto w-[240px] h-[54px] mt-11'>
						<TaskSquareIcon />
						Guardar
					</button>
				</form>
			</div>
		</>
	);
};
