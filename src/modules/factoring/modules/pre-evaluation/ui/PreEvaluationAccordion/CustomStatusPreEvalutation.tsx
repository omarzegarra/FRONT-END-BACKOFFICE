import { Typography } from '@mui/material';
import React from 'react';

interface Props {
	label: string;
	value?: string;
}

export const CustomStatusPreEvalutation = ({ label, value = '--' }: Props) => {
	return (
		<div className='flex flex-col justify-between h-auto gap-4'>
			<Typography variant='body2'>{label}</Typography>
			<div className='w-full border border-[#757677] rounded-md text-blue-400 text-sm font-normal px-4 py-3 max-h-[70px] overflow-y-auto break-words'>
				{value}
			</div>
		</div>
	);
};
