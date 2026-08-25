'use client';

import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { ButtonActions } from 'modules/customer-registration/shared/ButtonActions';
import { HeaderStaticSteps } from 'modules/customer-registration/shared/HeaderStaticSteps';
import { useInvestorProfile } from './useInvestorProfile';

export const InvestorProfileContainer = () => {
	const { control, errors, handleSubmit, isValid } = useInvestorProfile();

	return (
		<>
			<HeaderStaticSteps title='Perfil del inversionista' />

			<form
				className='w-full flex flex-1 gap-8 items-center justify-between flex-col'
				onSubmit={handleSubmit}>
				<div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-full'>
					<CustomSelectForms
						name='investmentPercentage'
						label='El porcentaje del patrimonio que la sociedad y/o empresa que Ud. representa, destina a inversiones es:'
						options={[]}
						control={control}
						variant='secondary'
						width='100%'
					/>

					<CustomSelectForms
						name='assetLiquidity'
						label='Al momento de hacer una inversión, para la sociedad y/o empresa que Ud. representa, la liquidez del activo es:'
						options={[]}
						control={control}
						variant='secondary'
						width='100%'
					/>

					<CustomSelectForms
						name='dependsOnInvestments'
						label='¿La sociedad y/o empresa que Ud. representa, dependen de sus inversiones para cubrir gastos cotidianos o corrientes?'
						options={[]}
						control={control}
						variant='secondary'
						width='100%'
					/>

					<CustomSelectForms
						name='investmentExpectations'
						label='¿Qué es lo que la sociedad y/o empresa que Ud. representa, espera de las inversiones que realiza?'
						options={[]}
						control={control}
						variant='secondary'
						width='100%'
					/>

					<CustomSelectForms
						name='hasFinanceDepartment'
						label='¿La sociedad y/o empresa que Ud. representa, cuenta con una gerencia de inversiones, área de finanzas o similar?'
						options={[]}
						control={control}
						variant='secondary'
						width='100%'
					/>

					<CustomSelectForms
						name='hasInvestmentExperience'
						label='¿La empresa y/o empresa que usted representa, tiene experiencia como inversionista?'
						options={[]}
						control={control}
						variant='secondary'
						width='100%'
					/>

					<CustomSelectForms
						name='investmentHorizon'
						label='¿Cuál es el tiempo que la sociedad y/o empresa que Ud. representa podría mantener inversiones sin realizar retiros significativos que excedan más del 70%?'
						options={[]}
						control={control}
						variant='secondary'
						width='100%'
					/>

					<CustomSelectForms
						name='crisisResponse'
						label='En caso que sus inversiones disminuyeran mas del 50% por el entorno económico en el que se encuentre, ¿Qué haría Ud. como representante de la sociedad y/o empresa evaluada?'
						options={[]}
						control={control}
						variant='secondary'
						width='100%'
					/>

					<CustomSelectForms
						name='riskPreference'
						label='En caso la sociedad y/o empresa que Ud. representa tuviera la oportunidad de aumentar su rendimiento potencial, pero aceptando un mayor riesgo que podría incluir pérdidas. Por favor indique la alternativa que mejor describe su preferencia:'
						options={[]}
						control={control}
						variant='secondary'
						width='100%'
					/>
				</div>
				<ButtonActions disabled={!isValid} />
			</form>
		</>
	);
};
