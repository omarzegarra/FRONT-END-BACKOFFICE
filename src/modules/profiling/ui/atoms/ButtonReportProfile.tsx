import { FileIcon } from '@global/icons';
import React from 'react';

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	label: string;
}

export const ButtonReportProfile = ({ label, ...props }: Props) => {
	return (
		<button
			className='flex flex-col items-center justify-center max-w-20 w-full hover:bg-skyblue-300/10 rounded-md px-4 py-2 transition-colors duration-200'
			{...props}>
			<FileIcon fill='#2c6cb4' />
			<span className='mt-2 block text-xs text-skyblue-300 font-medium'>
				{label}
			</span>
		</button>
	);
};
