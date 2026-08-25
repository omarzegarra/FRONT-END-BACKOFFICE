import { ArrowBackIcon } from '@global/icons/ArrowBackIcon';
import Link from 'next/link';

const layout = ({ children }: { children: React.ReactNode }) => {
	return (
		<div className='pt-4 sm:pt-6 space-y-5'>
			<Link
				href='/intranet'
				className='text-black flex items-center gap-2 text-sm sm:text-base'>
				<ArrowBackIcon />
				Anterior
			</Link>

			<section className='max-w-7xl mx-auto w-full'>{children}</section>
		</div>
	);
};

export default layout;
