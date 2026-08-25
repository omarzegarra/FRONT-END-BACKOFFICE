import { InfoCircleIcon } from '@global/icons';
import React from 'react';

interface Props {
	percentage: number;
}

export const ParameterizationTooltip = ({ percentage }: Props) => {
	return (
		<div className='relative flex items-center justify-center group'>
			<InfoCircleIcon />

			<div className='absolute -top-[4.8rem] -right-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible bg-[#e9f5ff] w-fit py-2 flex flex-col pl-2 pr-10 border border-blue-200 text-blue-400 rounded-md transition-opacity duration-300'>
				<span className='font-medium'>Peso:</span>
				<span>{percentage}%</span>

				<div className='absolute -bottom-[0.5rem] right-2'>
					<div className='w-0 h-0 border-l-[9px] border-r-[9px] border-t-[9px] border-l-transparent border-r-transparent border-t-[#e9f5ff] translate-y-[7px] -translate-x-[1px]' />
					<div className='w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-blue-200' />
				</div>
			</div>
		</div>
	);
};
