interface Props {
	children: React.ReactNode[];
	titleFirst: string;
	titleSecond: string;
}

export const ContainerAccounting = ({
	children,
	titleFirst,
	titleSecond,
}: Props) => {
	const [step1, step2] = children;

	return (
		<div className='grid grid-cols-1 md:grid-cols-2 text-black'>
			<div className='md:border-r-2 md:border-dashed md:border-[#1164E7]'>
				<header className='py-2 text-center text-[#1164E7] font-bold border-b-2 border-b-[#1164E7] text-sm sm:text-base'>
					<h2>Paso 1: {titleFirst}</h2>
				</header>
				<div className='p-2 py-8 sm:p-8'>{step1}</div>
			</div>
			<div>
				<header className='py-2 text-center text-[#14205B] font-bold border-b-2 border-b-[#14205B] text-sm sm:text-base'>
					<h2>Paso 2: {titleSecond}</h2>
				</header>
				<div className='p-2 py-8 sm:p-8'>{step2}</div>
			</div>
		</div>
	);
};
