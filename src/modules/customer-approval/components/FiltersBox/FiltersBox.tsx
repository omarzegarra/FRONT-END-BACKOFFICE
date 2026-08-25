'use client';

import {
	ForbiddenIcon,
	PencilEditIcon,
	ReciveSquareIcon,
	SearchIcon,
	SendSquareIcon,
	SmsIcon,
} from '../../../global/icons';
import { useFilterBox } from './useFilterBox';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { useRowSelection } from '@global/providers/RowSelectionProvider';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CircularProgress, Skeleton } from '@mui/material';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { ModalImportExcel } from 'modules/values/modules/custody/components/ModalImportExcel/ModalImportExcel';
import { ConfirmationModal } from '@ui/Atoms/ConfirmationModal/ConfirmationModal';

interface Props {
	isPending: boolean;
	dataLength?: number;
}

export const FiltersBox = ({ isPending, dataLength }: Props) => {
	const { selectRow } = useRowSelection();

	const {
		control,
		handleSubmit,
		onSubmit,
		handleCloseModalReports,
		handleOpenModalReports,
		modalReports,
		dataCompanyPermission,
		isFetchingCompanyPermission,
		dataCustomers,
		setSeachCustomer,
		isFetchingCustomers,
		dataRequired,
		isFetchingRequired,
		setSearchRequired,
		company,
		dateStart,
		handleResetForm,
		watchAllFields,
		onExportExcel,
		isPendingExcel,
		modalImport,
		handleEdit,
		handleDeleteLetter,
		rowDataSelect,
		modalDelete,
	} = useFilterBox(selectRow[0]);

	return (
		<>
			<div className='bg-white rounded-[10px] w-full'>
				<form
					onSubmit={handleSubmit(onSubmit)}
					className='px-[15px] py-4 lg:px-[26px]'>
					<div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4'>
						{isFetchingCompanyPermission ? (
							<Skeleton
								variant='rectangular'
								width='100%'
								height={48}
							/>
						) : (
							<CustomSelectForms
								name='company'
								label='Empresa:'
								options={dataCompanyPermission}
								control={control}
								width='100%'
							/>
						)}
						<CustomSearchInput
							name='customer'
							label='Código de Cliente:'
							options={dataCustomers}
							control={control}
							width='100%'
							onSearch={setSeachCustomer}
							loading={isFetchingCustomers}
							placeholder='Digite el cliente'
						/>
						<CustomInput
							name='names'
							label='Nombres y/o apellidos:'
							control={control}
							width='100%'
							placeholder='Nombres y apellidos'
						/>
						{isFetchingCompanyPermission ? (
							<Skeleton
								variant='rectangular'
								width='100%'
								height={48}
							/>
						) : (
							<CustomSelectForms
								name='company'
								label='Empresa:'
								options={dataCompanyPermission}
								control={control}
								width='100%'
							/>
						)}
					</div>
					<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-5 gap-x-[10px] gap-y-4 xl:gap-x-5 xl:flex xl:justify-end xl:flex-wrap'>
						<CustomButton
							variant='primary'
							sizes='sm'
							type='submit'
							disabled={company === '' || dateStart === '' || isPending}>
							{isPending ? (
								<CircularProgress
									sx={{ color: '#454748' }}
									size='30px'
								/>
							) : (
								<>
									<SearchIcon
										sx={{
											fontSize: '17px',
											color: 'white',
										}}
									/>
									Buscar
								</>
							)}
						</CustomButton>
						<CustomButton
							type='button'
							sizes='sm'
							variant='outline'
							onClick={handleResetForm}
							disabled={
								Object.keys(watchAllFields).every(
									(key) => !watchAllFields[key],
								) || isPending
							}>
							Limpiar
						</CustomButton>
					</div>
				</form>
			</div>
		</>
	);
};
