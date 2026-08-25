'use client';

import { ReactNode } from 'react';

interface TableStatusProps {
	title: string;
	description: string;
	icon?: ReactNode;
}

export const TableStatus = ({ title, description, icon }: TableStatusProps) => {
	return (
		<div className='flex min-h-[280px] w-full items-center justify-center rounded-[14px] border border-[#D7E7FF] bg-white px-6 py-10 text-center'>
			<div className='max-w-[420px] space-y-3'>
				{icon ?? <div className='mx-auto h-2 w-20 rounded-full bg-skyblue-800' />}
				<h3 className='text-[22px] font-semibold text-[#14205B]'>{title}</h3>
				<p className='text-sm leading-6 text-[#50607E]'>{description}</p>
			</div>
		</div>
	);
};