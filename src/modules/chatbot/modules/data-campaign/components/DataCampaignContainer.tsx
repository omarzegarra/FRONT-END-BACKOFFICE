'use client';

import { Typography } from '@mui/material';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomCheckboxController } from '@ui/Atoms/CustomCheckboxController/CustomCheckboxController';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { RichTextEditor } from '@ui/RichTextEditor/RichTextEditor';
import { useDataCampaign } from './useDataCampaign';


export const DataCampaignContainer = () => {
	const { control, handleSubmit, isValid } = useDataCampaign();

	return (
		<form
			className='w-full flex flex-1 gap-4 items-center justify-between flex-col max-w-xl mx-auto'
			onSubmit={handleSubmit}>
			<div className='flex flex-col gap-4 w-full'>
				<CustomInput
					control={control}
					name='title'
					variant='secondary'
					width='100%'
					label='Título de Campaña'
					placeholder='Digite el título de la campaña'
				/>

				<div className='w-full'>
					<Typography variant='secondaryLabel'>Canal de envío</Typography>
					<div className='flex items-center gap-6'>
						<CustomCheckboxController
							name='phone'
							control={control}
							label='WhatsApp'
						/>

						<CustomCheckboxController
							name='email'
							control={control}
							label='Correo'
						/>
					</div>
				</div>

				<div className='w-full'>
					<Typography variant='secondaryLabel'>Contenido</Typography>
					<RichTextEditor
						control={control}
						name='content'
						className='w-full [&>*:first-child]:rounded-t-xl [&>*:last-child]:rounded-b-xl [&>*:last-child]:min-h-[300px]'
					/>
				</div>
			</div>

			<div className={'flex items-center justify-center flex-col gap-4 w-full'}>
				<CustomButton
					className='w-full max-w-[250px]'
					disabled={!isValid}>
					Continuar
				</CustomButton>
			</div>
		</form>
	);
};
