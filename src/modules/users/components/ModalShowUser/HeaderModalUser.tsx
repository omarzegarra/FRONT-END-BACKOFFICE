interface Props {
	title: string;
	subtitle: string;
}

export const HeaderModalUser = ({ title, subtitle }: Props) => {
	return (
		<>
			<h3 className='font-bold text-[20px] text-blue-400 lg:text-[32px] mb-[30px]'>
				{title}
			</h3>

			<span className='font-medium text-base text-blue-400'>{subtitle}</span>
		</>
	);
};
