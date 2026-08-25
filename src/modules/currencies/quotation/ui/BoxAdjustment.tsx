import React from 'react';

interface Props {
	adjustmentBuy: number;
	label: string;
}

export const BoxAdjustment = ({ adjustmentBuy, label }: Props) => {
	return (
		<div className='space-y-2'>
			<span className='text-sm'>{label}</span>
			<div className='p-2 bg-blue-100 text-blue-200 w-full font-medium text-lg border-2 border-blue-200 rounded-md'>
				{adjustmentBuy}
			</div>
		</div>
	);
};
