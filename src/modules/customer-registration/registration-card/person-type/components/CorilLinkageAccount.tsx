import { CompanyType } from '@global/constants/enums';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { FormTerms } from '@ui/Atoms/FormTerms';
import { CustomMultipleSelect } from '@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect';
import { PopoverAddons } from './PopoverAddons';
import { useCorilLinkageAccount } from '../hooks/useCorilLinkageAccount';
import { Skeleton } from '@mui/material';

interface CorilLinkageAccountProps {
	watchTypeOption: string;
	variant?: 'primary' | 'secondary';
}

export const CorilLinkageAccount = ({
	watchTypeOption,
	variant = 'primary',
}: CorilLinkageAccountProps) => {
	const {
		company,
		corilAuthorizedData,
		corilLinkData,
		handleCheckboxChange,
		vinculationCorilWatch,
		control,
		isFetchingLinkRules,
		linkRules,
		isCompletedSourceOfFunds
	} = useCorilLinkageAccount();

	const corilCompanyLabel =
		company === CompanyType.SAF
			? 'SAF'
			: company === CompanyType.SAB
			? 'SAB'
			: company === CompanyType.ST
			? 'ST'
			: '';

	return (
		<div
			className={`${
				variant === 'secondary' ? 'max-w-[500px] mx-auto' : 'w-full '
			} transition-opacity duration-200 ${
				watchTypeOption !== '' ? 'opacity-100 h-fit' : 'opacity-0 h-0'
			}`}>
			<div className='flex gap-8 flex-col w-full mt-9 text-blue-400'>
				<div className='space-y-4 text-sm'>
					<p className='text-center'>
						¿Tiene alguna vinculación con Grupo Coril
						{corilCompanyLabel ? ` ${corilCompanyLabel}` : ''}?
					</p>
					<div className='flex items-center justify-center gap-6 mt-2'>
						<div className='inline-flex items-center gap-2'>
							<CustomCheckbox
								rounded
								checked={vinculationCorilWatch === true}
								onChange={() => handleCheckboxChange(true)}
							/>
							<span>Sí</span>
						</div>
						<div className='inline-flex items-center gap-2'>
							<CustomCheckbox
								rounded
								checked={vinculationCorilWatch === false}
								onChange={() => handleCheckboxChange(false)}
							/>
							<span>No</span>
						</div>
					</div>

					{vinculationCorilWatch && (
						<CustomSelectForms
							control={control}
							name='vinculationCoril'
							label='Indique su vinculación'
							variant='secondary'
							options={corilLinkData}
							width='100%'
						/>
					)}
				</div>

				{(company === CompanyType.SAB || company === CompanyType.SAF) && (
					<div className='w-full'>
						<CustomMultipleSelect
							classNameContainer='bg-transparent'
							control={control}
							name='officer'
							height='h-[50px]'
							items={corilAuthorizedData}
							isMultiSelect={false}
							placeholder='--Seleccione--'
							disabled={isCompletedSourceOfFunds}
							label={`${
								company === CompanyType.SAB
									? 'Seleccione Funcionario:'
									: 'Seleccione Promotor:'
							}`}
						/>
					</div>
				)}

				{isFetchingLinkRules ? (
					<Skeleton
						variant='rectangular'
						height={200}
					/>
				) : (
					<div className='flex-1 flex flex-col gap-2'>
						<FormTerms
							control={control}
							label='El envío de estados de inversión, estados de cuenta y cualquier otra documentación correspondiente, se realizará al correo electrónico registrado del cliente; quien declara y acepta dicha premisa.'
							name='policyTerms'
							className='text-xs sm:text-sm w-full'
							rounded={false}
						/>

						<FormTerms
							control={control}
							name='policyProtection'
							rounded={false}
							link={linkRules}
							label='Acepto las políticas de protección de datos personales.*'
							className='text-xs sm:text-sm w-full'
						/>

						<FormTerms
							control={control}
							name='addons'
							rounded={false}
							label='Doy mi consentimiento de tratamiento de datos para finalidades adicionales.'
							className='text-xs sm:text-sm w-full'
							extraComponent={<PopoverAddons />}
						/>
					</div>
				)}
			</div>
		</div>
	);
};
