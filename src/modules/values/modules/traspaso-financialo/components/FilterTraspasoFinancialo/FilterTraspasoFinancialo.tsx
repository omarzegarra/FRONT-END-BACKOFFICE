import { useFilterTraspasoFinancialo } from './useFilterTraspasoFinancialo';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { SearchIcon, SendSquareIcon, CheckIcon, CloseTransparentIcon } from '@global/icons';
import { CircularProgress, Skeleton } from '@mui/material';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { ConfirmationModal } from '@ui/Atoms/ConfirmationModal/ConfirmationModal';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useEffect } from 'react';
import { downloadInvoicesCavali, downloadInvoicesCavaliId } from "modules/values/services/traspaso-financialo.service";

interface Props {
	isPending: boolean;
	dataLength?: number;
	onSearch: (filters: {
		customer?: string;
		dateStart?: string;
		dateEnd?: string;
		required?: string;
		letterNumber?: string;
		valueNumber?: string;
		isin?: string;
		invoiceState?: string;
		observaciones?: string;
	}) => void;
}

export const FilterTraspasoFinancialo = ({ isPending, dataLength, onSearch }: Props) => {

	const {
		control,
		handleSubmit,
		onSubmit,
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
		approveModal,
		rejectModal,
		selectRow,
		onApprove,
		isPendingApprove,
		onReject,
		isPendingReject,
		exportCavali,
		isExporting,
		showRetry,
		retryExport,
		isRetrying,
		processStates,
	} = useFilterTraspasoFinancialo(onSearch);

	useEffect(() => {
		console.log('selectRow:', selectRow);
	}, [selectRow]);

	return (
		<>
			{approveModal.open && (
				<CustomModal
					onClose={approveModal.closeModal}
					open={approveModal.open}
					className='lg:!px-[40px] lg:!py-[30px]'>
					<ConfirmationModal
						handlePrevStep={approveModal.closeModal}
						handleNextStep={() => {
							onApprove();
							approveModal.closeModal();
						}}
						message='¿Estás seguro de aprobar las facturas seleccionadas?'
					/>
				</CustomModal>
			)}
			{rejectModal.open && (
				<CustomModal
					onClose={rejectModal.closeModal}
					open={rejectModal.open}
					className='lg:!px-[40px] lg:!py-[30px]'>
					<ConfirmationModal
						handlePrevStep={rejectModal.closeModal}
						handleNextStep={() => {
							onReject();
							rejectModal.closeModal();
						}}
						message='¿Estás seguro de rechazar las facturas seleccionadas?'
					/>
				</CustomModal>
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
						<CustomSelectForms
							name='invoiceState'
							label='Estado de Proceso:'
							options={processStates}
							control={control}
							width='100%'
							disabledDefaultValue={false}
						/>
						<CustomInput
							name='observaciones'
							label='Observaciones:'
							control={control}
							width='100%'
							placeholder='Digite observaciones'
						/>
					</div>
					<div className='grid grid-cols-2 mt-5 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:flex lg:justify-end'>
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
							onClick={() => approveModal.openModal()}
							disabled={isPendingApprove || selectRow.length === 0}
							type='button'>
							<CheckIcon
								sx={{
									fontSize: '17px',
									color: 'white',
								}}
							/>
							Aprobar
						</CustomButton>
						<CustomButton
							sizes='sm'
							variant='danger'
							onClick={() => rejectModal.openModal()}
							disabled={isPendingReject || selectRow.length === 0}
							type='button'>
							<CloseTransparentIcon
								sx={{
									fontSize: '17px',
									color: 'white',
								}}
							/>
							Rechazar
						</CustomButton>

						<CustomButton
							variant='outline-icon'
							sizes='sm'
							type='button'
							disabled={!showRetry || isRetrying}
							onClick={() => retryExport()}
						>
							{isRetrying ? (
								<CircularProgress sx={{ color: '#454748' }} size='20px' />
							) : (
								<SendSquareIcon sx={{ fontSize: '17px', color: 'blue.200' }} />
							)}
							Reintentar
						</CustomButton>

						<CustomButton
							variant='outline-icon'
							sizes='sm'
							type='button'
							disabled={isPending || isPendingExcel}
							onClick={() => onExportExcel()}>
							<SendSquareIcon
								sx={{
									fontSize: '17px',
									color: 'blue.200',
								}}
							/>
							Exportar excel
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
