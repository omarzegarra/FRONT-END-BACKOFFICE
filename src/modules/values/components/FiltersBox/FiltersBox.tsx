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
import { ModalReports } from '../ModalReports/ModalReports';
import { CircularProgress, Skeleton } from '@mui/material';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { ModalImportExcel } from 'modules/values/modules/custody/components/ModalImportExcel/ModalImportExcel';
import { ConfirmationModal } from '@ui/Atoms/ConfirmationModal/ConfirmationModal';
import { ModalDeleteLetter } from '../ModalDeleteLetter/ModalDeleteLetter';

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
		dataTipoInstrumento,
		isFetchingTipoInstrumento,
	} = useFilterBox(selectRow[0]);

	return (
		<>
			{modalReports && (
				<ModalReports
					data={selectRow[0]}
					handleClose={handleCloseModalReports}
					open={modalReports}
				/>
			)}
			{modalImport.open && (
				<ModalImportExcel
					open={modalImport.open}
					handleClose={modalImport.closeModal}
				/>
			)}

			{modalDelete.open && (
				<ModalDeleteLetter
					onClose={modalDelete.closeModal}
					open={modalDelete.open}
					handleDeleteLetter={handleDeleteLetter}
				/>
			)}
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
						<CustomDatePicker
							name='dateStart'
							label='Desde:'
							control={control}
							width='100%'
						/>
						<CustomDatePicker
							name='dateEnd'
							label='Hasta:'
							control={control}
							width='100%'
						/>
						<CustomInput
							name='isin'
							label='Nro ISIN:'
							control={control}
							width='100%'
							placeholder='Digite ISIN'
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
						<CustomSearchInput
							name='required'
							label='Obligado:'
							options={dataRequired}
							control={control}
							width='100%'
							onSearch={setSearchRequired}
							placeholder='Digite el cliente'
							loading={isFetchingRequired}
						/>
						{isFetchingTipoInstrumento ? (
							<Skeleton
								variant='rectangular'
								width='100%'
								height={48}
							/>
						) : (
							<CustomSelectForms
								name='typeInstrument'
								label='Tipo de instrumento:'
								options={dataTipoInstrumento}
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
							sizes='sm'
							variant='success'
							disabled={selectRow.length !== 1}
							onClick={handleEdit}>
							<PencilEditIcon />
							Editar
						</CustomButton>

						<CustomButton
							sizes='sm'
							variant='danger'
							onClick={modalDelete.openModal}
							disabled={selectRow.length !== 1}>
							<ForbiddenIcon />
							Anular
						</CustomButton>

						<CustomButton
							variant='outline-icon'
							sizes='sm'
							type='button'
							disabled={
								isPending || isPendingExcel || rowDataSelect.length === 0
							}
							onClick={() => onExportExcel()}>
							<SendSquareIcon
								sx={{
									fontSize: '17px',
								}}
								fill={rowDataSelect.length === 0 ? '#777EA0' : 'blue.200'}
							/>
							Exportar excel
						</CustomButton>
						<CustomButton
							variant='outline-icon'
							sizes='sm'
							type='button'
							onClick={() => {
								modalImport.openModal();
							}}>
							<ReciveSquareIcon
								sx={{
									fontSize: '17px',
									color: 'blue.200',
								}}
							/>
							Importar excel
						</CustomButton>
						<CustomButton
							sizes='sm'
							variant='outline-icon'
							disabled={selectRow.length === 0 || isPending}
							onClick={handleOpenModalReports}
							type='button'>
							<SmsIcon
								sx={{
									fontSize: '17px',
								}}
							/>
							Informar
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
