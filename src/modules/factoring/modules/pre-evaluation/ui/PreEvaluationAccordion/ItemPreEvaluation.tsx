import { AddSquareIcon, CheckWhiteIcon } from '@global/icons';
import { PropsWithChildren } from 'react';

interface Props extends PropsWithChildren {
	name: string;
	isNewPreEvaluation?: boolean;
	onClick?: () => void;
}

export const ItemPreEvaluation = ({
	name,
	children,
	isNewPreEvaluation = false,
	onClick,
}: Props) => {
	return (
		<div className='space-y-4 w-full'>
			<div className='text-blue-400 p-3 rounded-md bg-skyblue-150 font-medium flex items-center justify-between'>
				<div className='flex items-center gap-4'>
					<CheckWhiteIcon />
					{name}
				</div>

				{isNewPreEvaluation && (
					<button
						className='rounded-md px-2 py-1.5 max-w-[180px] w-full bg-blue-400 text-white flex items-center gap-2 justify-center text-sm'
						type='button'
						onClick={onClick}>
						<AddSquareIcon />
						Adjuntar
					</button>
				)}
			</div>

			<div className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
				{children}
			</div>
		</div>
	);
};
