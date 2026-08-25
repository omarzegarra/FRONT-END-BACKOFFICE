'use client';

import { Typography } from '@mui/material';
import { CustomMultipleSelect } from '@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect';
import { ButtonActions } from 'modules/customer-registration/shared/ButtonActions';
import { HeaderStaticSteps } from 'modules/customer-registration/shared/HeaderStaticSteps';
import { SubmissionDocuments } from './SubmissionDocuments';

export const SubmissionDocumentsContainer = () => {
	const { control, isValid, handleSubmit } = SubmissionDocuments();

	return (
		<>
			<HeaderStaticSteps title='Remisión de documentos' />

			<form
				className='w-full flex flex-1 gap-8 items-center justify-between flex-col'
				onSubmit={handleSubmit}>
				<div className='space-y-8 w-full sm:max-w-[350px]'>
					<div className='w-full'>
						<Typography
							component='label'
							variant='secondaryLabel'>
							Indique la modalidad de presentación de ordenes
						</Typography>

						<CustomMultipleSelect
							name='presentationOrders'
							items={[
								{
									label: 'Escritas',
									value: 'escritas',
								},
								{
									label: 'Telefónicas',
									value: 'telefonicas',
								},
								{
									label: 'aplicación web',
									value: 'aplicacion Web',
								},
								{
									label: 'Correo electrónico',
									value: 'correo electronico',
								},
							]}
							placeholder='--Seleccione--'
							height='h-[50px]'
							control={control}
						/>
					</div>

					<div className='w-full'>
						<Typography
							component='label'
							variant='secondaryLabel'>
							Indique la modalidad de estados de inversion y otras
							comunicaciones
						</Typography>

						<CustomMultipleSelect
							name='stateInversion'
							items={[
								{
									label: 'Digital (a través sitio web de grupo Coril',
									value: 'digital',
								},
								{
									label: 'Física',
									value: 'fisica',
								},
							]}
							placeholder='--Seleccione--'
							height='h-[50px]'
							control={control}
						/>
					</div>
				</div>

				<ButtonActions disabled={!isValid} />
			</form>
		</>
	);
};
