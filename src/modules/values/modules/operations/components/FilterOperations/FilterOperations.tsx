import { useFilterOperations } from './useFilterOperations';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { MaximizeIcon, SearchIcon, SendSquareIcon } from '@global/icons';
import { CircularProgress, Skeleton } from '@mui/material';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { ConfirmationModal } from '@ui/Atoms/ConfirmationModal/ConfirmationModal';
import { CustomModal } from '@ui/CustomModal/CustomModal';

interface Props {
	isPending: boolean;
	dataLength?: number;
}

export const FilterOperations = ({ isPending, dataLength }: Props) => {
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
		massiveApproval,
		selectRow,
		onConfirmMassiveApproval,
	} = useFilterOperations();

	return (
		<>
			{massiveApproval.open && (
				<CustomModal
					onClose={massiveApproval.closeModal}
					open={massiveApproval.open}
					className='lg:!px-[40px] lg:!py-[30px]'>
					<ConfirmationModal
						handlePrevStep={massiveApproval.closeModal}
						handleNextStep={onConfirmMassiveApproval}
						message='¿Estás seguro de ejecutar la aprobación masiva para este cliente?'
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
						<CustomInput
							name='letterNumber'
							label='Número de carta:'
							control={control}
							width='100%'
							placeholder='Digite el número'
							type='number'
						/>
						<CustomInput
							name='valueNumber'
							label='Número de valor:'
							control={control}
							width='100%'
							placeholder='Digite el número'
							type='number'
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
							variant='primary'
							onClick={massiveApproval.openModal}
							disabled={selectRow.length !== 1}
							type='button'>
							<MaximizeIcon
								sx={{
									fontSize: '17px',
									color: 'white',
								}}
							/>
							Masivo
						</CustomButton>

						<CustomButton
							variant='outline-icon'
							sizes='sm'
							type='button'
							disabled={isPending || isPendingExcel || selectRow.length === 0}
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
