import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useRegisterNewValue } from './useRegisterNewValue';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { Skeleton } from '@mui/material';

export const RegisterNewValue = () => {
	const {
		handleSubmit,
		control,
		onSubmit,
		setSearchInvestment,
		isFetchingInvestment,
		dataApplication,
		isFetchingApplication,
		handleResetForm,
		listApplications,
		isDisabled,
		isFetchingObligor,
		setSearchObligors,
		dataObligor,
		isEdit,
	} = useRegisterNewValue();

	return (
		<form
			onSubmit={handleSubmit(onSubmit)}
			className='mt-[60px]'>
			<div className='grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-2'>
				<div className='flex gap-y-8 flex-col sm:gap-x-4 sm:flex-row'>
					<div className='flex-1'>
						<CustomInput
							control={control}
							name='number'
							label='Número'
							disabled
							placeholder='---'
							width='100%'
						/>
					</div>
					<button
						className='btn-blue-dark w-full h-[50px] sm:w-[190px]'
						type='button'
						onClick={handleResetForm}>
						Limpiar
					</button>
				</div>
				<CustomSearchInput
					name='investment'
					label='Inversión'
					control={control}
					width='100%'
					placeholder='Digite la inversión'
					options={listApplications}
					onSearch={setSearchInvestment}
					loading={isFetchingInvestment}
				/>
				<CustomInput
					control={control}
					name='type'
					label='Tipo'
					placeholder='--Seleccione--'
					disabled
					width='100%'
				/>
				{isFetchingApplication ? (
					<Skeleton
						variant='rectangular'
						width='100%'
						height={48}
					/>
				) : (
					<CustomSelectForms
						control={control}
						name='aplication'
						label='Aplicación'
						options={dataApplication}
						width='100%'
					/>
				)}
				<CustomInput
					control={control}
					name='documentNumber'
					label='Número de documento:'
					placeholder='Digite nro'
					width='100%'
				/>
				<div className='grid grid-cols-1 gap-y-8 lg:grid-cols-2 gap-x-[14px]'>
					<CustomInput
						control={control}
						name='currencyType'
						label='Moneda'
						disabled
						placeholder='--Seleccione--'
						width='100%'
					/>
					<CustomInput
						control={control}
						name='amount'
						label='Importe:'
						placeholder='Digite importe'
						width='100%'
					/>
				</div>

				<CustomSearchInput
					name='required'
					label='Obligado:'
					control={control}
					width='100%'
					placeholder='Digite el obligado'
					options={dataObligor}
					onSearch={setSearchObligors}
					loading={isFetchingObligor}
				/>
				<div className='grid grid-cols-1 gap-y-8 lg:grid-cols-2 gap-x-[14px]'>
					<CustomDatePicker
						control={control}
						name='dateStart'
						label='Fecha de emisión'
						width='100%'
					/>
					<CustomDatePicker
						control={control}
						name='dateEnd'
						label='Fecha de vencimiento'
						width='100%'
					/>
				</div>
			</div>
			<button
				className='btn-blue mx-auto mt-20 w-[220px] h-[50px]'
				type='submit'
				disabled={isDisabled}>
				{!isEdit ? 'Guardar' : 'Actualizar'}
			</button>
		</form>
	);
};
