import { Radio } from '@mui/material';
import React from 'react';
import { Control, Controller } from 'react-hook-form';

interface Props {
	control: Control;
}

export const OptionsScheduling = ({ control }: Props) => {
	return (
		<Controller
			name='scheduleOption'
			control={control}
			render={({ field }) => (
				<div className='flex flex-col'>
					<label className='flex items-center gap-2 text-sm text-blue-600'>
						<Radio
							{...field}
							checked={field.value === 'now'}
							onChange={() => field.onChange('now')}
							value='now'
						/>
						Enviar ahora
					</label>

					<label className='flex items-center gap-2 text-sm text-blue-600'>
						<Radio
							{...field}
							checked={field.value === 'later'}
							onChange={() => field.onChange('later')}
							value='later'
						/>
						Programar para más tarde
					</label>
				</div>
			)}
		/>
	);
};
