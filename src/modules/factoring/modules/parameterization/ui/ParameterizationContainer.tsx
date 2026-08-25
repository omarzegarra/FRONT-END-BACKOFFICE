'use client';

import { ParameterizationHeader } from './ParameterizationHeader';
import { ParameterizationAccordeon } from './ParameterizationAccordeon/ParameterizationAccordeon';
import { CustomItemParameterization } from './CustomItemParameterization/CustomItemParameterization';
import {
	DATA_CONSULTA_SUNAT,
	DATA_CORPORATIVE,
	DATA_FINEXO,
	DATA_SCORING,
	DATA_SENTINEL,
	DATA_TOP_10_MIL,
} from '../const/mocks';
import { renderAccordeon } from './RenderAccourdeon';

export const ParameterizationContainer = () => {
	return (
		<section className='max-w-7xl w-full mx-auto min-h-[calc(100vh-20rem)]  bg-white mt-8 rounded-xl border-[#D1DDF1] border text-[#14205B] p-8 flex flex-col gap-8'>
			<ParameterizationHeader />

			<ParameterizationAccordeon
				title='FINEXO'
				percentage={100}
				hasWeight
				weightPercentage={100}>
				{DATA_FINEXO.map(renderAccordeon)}
			</ParameterizationAccordeon>

			<ParameterizationAccordeon
				title='CONSULTA SUNAT'
				percentage={100}
				hasWeight
				weightPercentage={100}>
				{DATA_CONSULTA_SUNAT.map(renderAccordeon)}
			</ParameterizationAccordeon>

			<ParameterizationAccordeon
				title='SENTINEL'
				percentage={100}
				hasWeight
				weightPercentage={100}>
				{DATA_SENTINEL.map(renderAccordeon)}
			</ParameterizationAccordeon>

			<ParameterizationAccordeon
				hasWeight
				percentage={100}
				title='TOP 10 MIL'
				weightPercentage={100}>
				{DATA_TOP_10_MIL.map(renderAccordeon)}
			</ParameterizationAccordeon>

			<ParameterizationAccordeon
				title='SCORING PUNTUACIÓN'
				percentage={100}>
				<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
					{DATA_SCORING.map((item, i) => (
						<CustomItemParameterization
							key={i}
							label={item.label}
							firstColumn={item.firstColumn}
							secondColumn={item.secondColumn}
						/>
					))}
				</div>
			</ParameterizationAccordeon>

			<ParameterizationAccordeon
				title='SCORING TAMAÑO DE EMPRESA'
				percentage={100}>
				<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
					{DATA_CORPORATIVE.map((item, i) => (
						<CustomItemParameterization
							key={i}
							label={item.label}
							firstColumn={item.firstColumn}
							secondColumn={item.secondColumn}
						/>
					))}
				</div>
			</ParameterizationAccordeon>
		</section>
	);
};
