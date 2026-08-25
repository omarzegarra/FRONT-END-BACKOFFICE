import { SearchIcon } from '@global/icons';

export const TemplateSearchByCompany = () => {
	return (
		<div className='w-full flex flex-col items-center justify-center bg-white text-blue-600 min-h-[500px] gap-4 rounded-lg px-4'>
			<div className='bg-blue-100 p-4 rounded-full'>
				<SearchIcon fill='#14205B' />
			</div>

			<div className='space-y-2 text-center'>
				<h2 className='text-2xl lg:text-3xl font-medium'>
					Empieza tu búsqueda de empresa
				</h2>
				<p className='text-sm lg:text-base'>
					Usa el filtro de empresa y presiona buscar para ver los activos
					registrados.
				</p>
			</div>
		</div>
	);
};
