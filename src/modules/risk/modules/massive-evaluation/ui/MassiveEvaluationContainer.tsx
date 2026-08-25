'use client';

import { DownloadIcon } from '@global/icons/DownloadIcon';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { BoxDropzoneController } from '@ui/BoxDropzoneController/BoxDropzoneController';
import { FormProvider } from 'react-hook-form';
import { useMassiveEvaluation } from '../hooks/useMassiveEvaluation';
import { CustomModalReport } from 'modules/risk/components/CustomModalReport/CustomModalReport';

export const MassiveEvaluationContainer = () => {
	const { formMethods, handleSubmit, modalMethods, onDownloadTemplate } =
		useMassiveEvaluation();

	return (
		<FormProvider {...formMethods}>
			<section className='w-full mx-auto min-h-[calc(100vh-20rem)] bg-white mt-8 rounded-xl border-[#D1DDF1] border text-[#14205B] p-8 flex flex-col gap-8'>
				<form
					className='flex flex-col gap-8 max-w-md mx-auto w-full'
					onSubmit={handleSubmit}>
					<CustomModalReport
						open={modalMethods.open}
						onClose={modalMethods.closeModal}
						onSubmit={handleSubmit}
						title='Generación de Evaluación de Riesgos'
						desc='¿Está seguro que desea generar los reportes de Evaluación de Riesgos Masivos?'
					/>

					<div className='space-y-6'>
						<h1 className='text-xl font-medium text-center'>
							Generación de Evaluación de Riesgos
						</h1>

						<CustomDatePicker
							control={formMethods.control}
							label='Seleccione la fecha'
							name='date'
							floatingLabelText={false}
						/>
					</div>

					<div className='flex items-center justify-between gap-4'>
						<p className='text-sm'>
							Carga aquí tu archivo para la generación masiva de Evaluación de
							Riesgos
						</p>

						<div
							className='bg-blue-500 p-2 w-fit rounded-md cursor-pointer'
							onClick={onDownloadTemplate}>
							<DownloadIcon />
						</div>
					</div>

					<BoxDropzoneController
						name='file'
						accept='xlsx'
						maxFiles={1}
						required
					/>

					<div className='space-y-2 w-full'>
						<CustomButton
							className='w-full'
							type='button'
							onClick={modalMethods.openModal}
							disabled={!formMethods.formState.isValid}>
							Procesar
						</CustomButton>
						<CustomButton
							variant='link-sencondary'
							className='w-full'
							type='button'>
							Cancelar
						</CustomButton>
					</div>
				</form>
			</section>
		</FormProvider>
	);
};
