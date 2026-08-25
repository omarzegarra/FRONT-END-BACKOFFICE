'use client';

import { AddSquareIcon } from '@global/icons';
import { ButtonActions } from 'modules/customer-registration/shared/ButtonActions';
import { FormProvider } from 'react-hook-form';
import { useBeneficiaryPatrimony } from '../hooks/useBeneficiaryPatrimony';
import { AccordeonPatrimony } from './AccordeonPatrimony';

export const BeneficiaryPatrimonyContainer = () => {
	const {
		addBeneficiary,
		formBeneficiary,
		handleSubmit,
		fields,
		openIndex,
		handleChangeOpenIndex,
		removeBeneficiary,
		documentTypes,
		dataBeneficiaryType,
		isCompleted,
	} = useBeneficiaryPatrimony();

	return (
		<FormProvider {...formBeneficiary}>
			<form
				className='w-full flex flex-1 gap-4 items-center justify-between flex-col'
				onSubmit={handleSubmit}>
				{fields.map((form, index) => {
					return (
						<AccordeonPatrimony
							key={form.id}
							handleChangeOpenIndex={handleChangeOpenIndex}
							index={index}
							openIndex={openIndex}
							remove={removeBeneficiary}
							documentTypeData={documentTypes}
							beneficiaryTypeData={dataBeneficiaryType}
							isCompleted={isCompleted}
						/>
					);
				})}
				<footer className='w-full grid lg:grid-cols-3 gap-4'>
					<div className='flex items-center justify-center lg:items-start lg:justify-start'>
						<button
							className='bg-[#2C6CB4] disabled:bg-[#2C6CB4]/40 text-white w-full sm:w-[250px] h-14 rounded-xl flex items-center gap-2 justify-center'
							type='button'
							onClick={addBeneficiary}>
							<AddSquareIcon className='size-5' />
							Agregar beneficiario
						</button>
					</div>
					<ButtonActions disabled={!formBeneficiary.formState.isValid} />
				</footer>
			</form>
		</FormProvider>
	);
};
