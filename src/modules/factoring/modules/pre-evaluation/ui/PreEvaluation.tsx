'use client';

import {
	Accordion,
	AccordionDetails,
	AccordionSummary,
	Typography,
} from '@mui/material';
import { PreEvaluationHeader } from './PreEvaluationHeader/PreEvaluationHeader';
import { ArrowDownIcon } from '@global/icons';
import { ItemPreEvaluation } from './PreEvaluationAccordion/ItemPreEvaluation';
import { CustomStatusPreEvalutation } from './PreEvaluationAccordion/CustomStatusPreEvalutation';
import { useModal } from '@global/hooks/useModal';
import { PreEvaluationModalFile } from './PreEvaluationModals/PreEvaluationModalFile';

export const PreEvaluation = () => {
	const handleModal = useModal();

	return (
		<section className='max-w-7xl w-full mx-auto min-h-[calc(100vh-20rem)]  bg-white mt-8 rounded-xl border-[#D1DDF1] border text-[#14205B] p-8 flex flex-col gap-8'>
			<PreEvaluationHeader />

			<PreEvaluationModalFile
				open={handleModal.open}
				onClose={handleModal.closeModal}
			/>

			<Accordion className='!shadow-none'>
				<AccordionSummary
					className='flex items-center justify-between rounded-[10px] mt-3 '
					expandIcon={<ArrowDownIcon className='text-white text-[34px]' />}
					sx={{
						flexDirection: 'row-reverse',
						backgroundColor: '#0A3D8D',
						color: '#fff',
					}}>
					<div className='flex items-center justify-between w-full ml-2'>
						<Typography>Resultados de Pre evaluación</Typography>
					</div>
				</AccordionSummary>
				<AccordionDetails
					sx={{ padding: '0', marginTop: '1rem' }}
					className='space-y-4'>
					<ItemPreEvaluation name='INSPEKTOR'>
						<CustomStatusPreEvalutation
							label='Compliance clientes'
							value='--'
						/>
					</ItemPreEvaluation>

					<ItemPreEvaluation name='TOP 10MIL'>
						<CustomStatusPreEvalutation
							label='Pertenecer mayor o igual a 1 año'
							value='--'
						/>
					</ItemPreEvaluation>

					<ItemPreEvaluation name='SUNAT'>
						<CustomStatusPreEvalutation
							label='Años de operación mayor o igual a 3 años'
							value='--'
						/>

						<CustomStatusPreEvalutation
							label='Número de trabajadores (Como mínimo 5)'
							value='--'
						/>
					</ItemPreEvaluation>

					<ItemPreEvaluation name='SENTINEL'>
						<CustomStatusPreEvalutation
							label='Créditos vencidos menor a 3% Deuda Total de Crédito directo'
							value='--'
						/>

						<CustomStatusPreEvalutation
							label='Deuda refinanciada en Sentinel Menor a 12 meses de solución'
							value='--'
						/>
					</ItemPreEvaluation>

					<ItemPreEvaluation
						name='FINEXO'
						isNewPreEvaluation
						onClick={handleModal.openModal}>
						<CustomStatusPreEvalutation
							label='Retrasos menor o igual al 15%'
							value='--'
						/>

						<CustomStatusPreEvalutation
							label='Reprogramaciones menor o igual a 10%'
							value='--'
						/>

						<CustomStatusPreEvalutation
							label='Pagos con retrasos en los últimos 2 meses menor o igual a 15%'
							value='--'
						/>

						<CustomStatusPreEvalutation
							label='Pagos con reprogramaciones en los últimos 3 meses menor o igual a 5%'
							value='--'
						/>
					</ItemPreEvaluation>
				</AccordionDetails>
			</Accordion>
		</section>
	);
};
