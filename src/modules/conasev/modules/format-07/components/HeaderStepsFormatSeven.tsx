import { ArrowRightIcon } from '@global/icons/ArrowRightIcon';
import { TABS_FORMAT_07 } from '../constants';

interface Props {
	step: number;
}

export const HeaderStepsFormatSeven = ({ step }: Props) => {
	return (
		<header className='grid grid-cols-3 font-medium bg-[#EBECF2] min-h-12 rounded-t-lg text-[#667085]'>
			{TABS_FORMAT_07.map(({ id, title }) => (
				<div
					key={id}
					className={`inline-flex gap-2 items-center justify-center rounded-t-lg px-2 ${
						step === id && 'bg-white text-[#0A3D8D]'
					}`}>
					<span className='text-sm md:text-base'>
						{id + 1}. {title}
					</span>
					<span className='hidden md:block'>
						<ArrowRightIcon fill={step === id ? '#0A3D8D' : '#667085'} />
					</span>
				</div>
			))}
		</header>
	);
};
