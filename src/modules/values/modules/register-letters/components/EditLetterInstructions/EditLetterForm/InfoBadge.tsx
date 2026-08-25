interface Props {
	name: string;
	value: unknown;
}

export const InfoBadge = ({ name, value }: Props) => {
	return (
		<div className='flex items-center'>
			<span className='bg-sky-100 px-3.5 py-2 font-medium rounded-[6px]'>
				{name}
			</span>
			<span className='font-normal ml-[10px] text-xs lg:text-sm'>
				{String(value ?? '')}
			</span>
		</div>
	);
};
