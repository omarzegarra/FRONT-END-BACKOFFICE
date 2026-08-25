import { Typography } from '@mui/material';

interface Props {
	firstColumn?: string;
	secondColumn?: string;
	thirdColumn?: string;
	label: string;
}

export const CustomItemParameterization = ({
	firstColumn,
	secondColumn,
	label,
	thirdColumn,
}: Props) => {
	return (
		<div className='flex flex-col gap-2'>
			<Typography className='text-sm'>{label}</Typography>

			<div
				className={`border-2 border-gray-200 grid ${
					!thirdColumn ? 'grid-cols-2' : 'grid-cols-3'
				} rounded-md w-full`}>
				<div className='border-r-2 border-gray-200 p-3 rounded-r-none rounded-b-none rounded-md'>
					{firstColumn}
				</div>

				{thirdColumn && (
					<div className='border-r-2 border-gray-200 p-3 rounded-r-none rounded-b-none rounded-md'>
						{secondColumn}
					</div>
				)}

				<div
					className={`flex items-center justify-end p-3 bg-[#e9f5ff]  rounded-r-none rounded-b-none rounded-md`}>
					{thirdColumn ? thirdColumn : secondColumn}
				</div>
			</div>
		</div>
	);
};
