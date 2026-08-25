'use client';

import { AddSquareIcon } from '@global/icons';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { ButtonActions } from '../../../../shared/ButtonActions';
import { useBankingData } from './useBankingData';
import { BankingTable } from './BankingTable';
import { CustomMultipleSelect } from '@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect';
import { Alert, AlertTitle, Box } from '@mui/material';

export const BankingDataContainer = () => {
	const {
		control,
		handleSubmit,
		currenciesData,
		typeAccountData,
		financialEntitiesData,
		isValid,
		bankData,
		sendBankData,
		errors,
		watchNumberAccount,
		onDeleteBankData,
		onFoundAccountBank,
		company,
		requiresCCI,
	} = useBankingData();

	// Para empresa 22, los datos bancarios no son obligatorios
	const isBankDataOptional = company === "22";
	const canContinue = !requiresCCI || isBankDataOptional || bankData.length >= 1;

	return (
		<>
			<form
				className='w-full flex flex-1 gap-8 items-center justify-between flex-col'
				onSubmit={handleSubmit}>
				<div className='mx-auto sm:max-w-xs w-full flex flex-col gap-6'>
					<CustomInput
						name='cci'
						label='Ingrese su CCI'
						control={control}
						variant='secondary'
						width='100%'
						placeholder='Digite el CCI'
					/>

					<button
						className='w-full btn-blue-dark h-14 disabled:bg-[#D2E3F6]'
						type='button'
						onClick={() => onFoundAccountBank()}>
						Verificar
					</button>
				</div>
				<h3 className='text-blue-400 font-medium text-base'>
					Datos del Código de Cuenta Interbancaria(CCI)
				</h3>
				<div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-full'>
					<div className='lg:col-span-2'>
						<CustomInput
							control={control}
							name='name'
							label='Nombre del Titular'
							variant='secondary'
							width='100%'
							placeholder=''
							disabled
						/>
					</div>
					<CustomMultipleSelect
						name='financialEntity'
						label='Entidad Financiera'
						items={financialEntitiesData}
						control={control}
						height='h-[50px]'
						isMultiSelect={false}
						placeholder='--Seleccione--'
						disabled={true}
					/>

					<CustomSelectForms
						name='money'
						label='Moneda'
						options={currenciesData}
						control={control}
						variant='secondary'
						width='100%'
						disabled={true}
					/>

					<CustomInput
						name='numberAccount'
						label='Número de Cuenta'
						control={control}
						variant='secondary'
						width='100%'
						hasValidation
						placeholder='Digite el número de cuenta'
						errorMessage={errors?.numberAccount?.message}
						disabled={true}
					/>

					<CustomSelectForms
						name='typeAcount'
						label='Tipo de Cuenta'
						options={typeAccountData}
						control={control}
						variant='secondary'
						width='100%'
					/>
				</div>

				{/* <Alert severity="success" variant="outlined">
					<AlertTitle>Nota:</AlertTitle>
					Asegúrese de que los datos ingresados sean correctos antes de proceder con el registro de la cuenta bancaria.
				</Alert> */}

				{bankData.length > 0 && (
					<BankingTable
						data={bankData}
						onDeleteBankData={onDeleteBankData}
					/>
				)}

				<footer className='w-full grid lg:grid-cols-3 gap-4'>
					<div className='flex items-center justify-center lg:items-start lg:justify-start'>
						<button
							className='bg-[#2C6CB4] disabled:bg-[#2C6CB4]/40 text-white w-full sm:w-[250px] h-14 rounded-xl flex items-center gap-2 justify-center'
							type='submit'
							disabled={!isValid}>
							<AddSquareIcon className='size-5' />
							Agregar cuenta
						</button>
					</div>

					<ButtonActions
						type='button'
						disabled={!canContinue}
						onClick={sendBankData}
					/>
				</footer>
			</form>
		</>
	);
};
