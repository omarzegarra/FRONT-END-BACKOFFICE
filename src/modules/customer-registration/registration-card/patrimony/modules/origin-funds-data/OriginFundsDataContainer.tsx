'use client';

import { Typography } from '@mui/material';
import { CustomMultipleSelect } from '@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect';
import { ButtonActions } from 'modules/customer-registration/shared/ButtonActions';
import { HeaderStaticSteps } from 'modules/customer-registration/shared/HeaderStaticSteps';
import { useOriginFundsData } from './useOriginFundsData';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import {
	BANKS,
	CURRENCIES,
	OPTIONS,
	TYPE_ACCOUNTS,
} from 'modules/customer-registration/consts/mocks';
import { AddSquareIcon } from '@global/icons';
import { AccountsTable } from './AccountsTable';

export const OriginFundsDataContainer = () => {
	const {
		errors,
		control,
		isValid,
		originFundsData,
		accounts,
		originFundsWatch,
		handleRemoveAccount,
		handleSubmit,
		handleSendData,
	} = useOriginFundsData();

	return (
		<>
			<HeaderStaticSteps title='Origen de Fondos' />

			<form
				className='w-full flex flex-1 gap-8 items-center justify-between flex-col'
				onSubmit={handleSubmit}>
				<div className='space-y-8 w-full'>
					<div className='sm:max-w-[350px] w-full'>
						<Typography
							component='label'
							variant='secondaryLabel'>
							Indique el origen de fondos
						</Typography>

						<CustomMultipleSelect
							name='originFunds'
							label='Origen de Fondos'
							items={originFundsData}
							placeholder='--Seleccione--'
							height='h-[50px]'
							control={control}
						/>
					</div>

					<div className='w-full space-y-4'>
						<h2 className='text-2xl text-center font-medium'>
							Referencias de empresas del sistemas Financiero
						</h2>

						<div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-full'>
							<CustomSelectForms
								name='hasBankAccount'
								label='¿Tiene Cuenta Bancaria?'
								options={OPTIONS}
								control={control}
								variant='secondary'
								width='100%'
							/>
							<CustomSelectForms
								name='entityFinancier'
								label='Entidad Financiera'
								options={BANKS}
								control={control}
								variant='secondary'
								width='100%'
							/>
							<CustomSelectForms
								name='currency'
								label='Moneda'
								options={CURRENCIES}
								control={control}
								variant='secondary'
								width='100%'
							/>
							<CustomSelectForms
								name='typeAccount'
								label='Tipo de cuenta'
								options={TYPE_ACCOUNTS}
								control={control}
								variant='secondary'
								width='100%'
							/>
							<CustomInput
								name='numberAccount'
								label='Número de cuenta'
								control={control}
								variant='secondary'
								width='100%'
								hasValidation
								errorMessage={errors.numberAccount?.message}
							/>
							<CustomInput
								name='cci'
								label='CCI'
								control={control}
								variant='secondary'
								width='100%'
								hasValidation
								errorMessage={errors.cci?.message}
							/>
						</div>
					</div>

					{accounts.length > 0 && (
						<AccountsTable
							data={accounts}
							onDelete={handleRemoveAccount}
						/>
					)}
				</div>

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
						disabled={accounts.length < 1 || !originFundsWatch}
						onSubmit={handleSendData}
					/>
				</footer>
			</form>
		</>
	);
};
