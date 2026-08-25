import { MainTableDatails } from './MainTableDatails';
import { ResumeTable } from './ResumeTable';
import { DetailsProducts } from './DetailsProducts';

export const DetailsData = () => {
	return (
		<div className='flex items-center flex-col gap-4 justify-center gap-x-5 mt-[24px] text-blue-400'>
			<h3 className='text-xl lg:text-2xl font-bold'>
				Detalle del Perfilamiento
			</h3>

			<MainTableDatails />
			<ResumeTable />
			<DetailsProducts />
		</div>
	);
};
