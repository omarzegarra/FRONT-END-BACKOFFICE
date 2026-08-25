import { PeriodoDescargaItem } from 'modules/accounting/interfaces/request/purcharse.request.interface';

interface PeriodoDescargaTableProps {
	items: (PeriodoDescargaItem & { ruc: string })[];
	isLoading: boolean;
	selectedCount?: number;
}

const MESES_ES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

const formatPeriodo = (periodo: string): string => {
	if (!periodo || periodo.trim() === '') return '---';
	const year = periodo.substring(0, 4);
	const monthIdx = parseInt(periodo.substring(4, 6), 10) - 1;
	const monthName = MESES_ES[monthIdx] ?? periodo.substring(4, 6);
	return `${monthName} ${year}`;
};

const hasPeriodo = (periodo: string) => !!periodo && periodo.trim() !== '';

const SkeletonCard = () => (
	<div className='flex flex-col gap-2 border border-gray-200 rounded-lg px-4 py-3 min-w-[160px] max-w-[220px] bg-white shadow-sm'>
		<div className='h-3 bg-gray-200 rounded animate-pulse w-1/2' />
		<div className='h-5 bg-gray-200 rounded animate-pulse w-3/4' />
		<div className='h-4 bg-gray-200 rounded-full animate-pulse w-1/2 mt-1' />
	</div>
);

export const PeriodoDescargaTable = ({ items, isLoading, selectedCount = 1 }: PeriodoDescargaTableProps) => {
	if (!isLoading && items.length === 0) return null;

	return (
		<div className='mb-4'>
			<p className='text-xs font-semibold text-blue-800 mb-2 uppercase tracking-wide'>
				Periodos de descarga
			</p>
			<div className='flex flex-wrap gap-3'>
				{isLoading
					? Array.from({ length: selectedCount }).map((_, i) => <SkeletonCard key={i} />)
					: items.map((item) => (
							<div
								key={item.codemp}
								className={`flex flex-col rounded-lg px-4 py-3 min-w-[160px] max-w-[220px] bg-white shadow-sm hover:shadow-md transition-shadow border ${hasPeriodo(item.periodo) ? 'border-blue-100' : 'border-red-400'}`}>
								<span className='text-[10px] font-semibold text-blue-500 uppercase tracking-wide mb-0.5'>
									RUC
								</span>
								<span className='text-sm font-bold text-gray-800 leading-tight mb-2 truncate' title={item.ruc}>
									{item.ruc}
								</span>
								<span className='text-[10px] font-semibold text-blue-500 uppercase tracking-wide mb-0.5'>
									Periodo de Descarga
								</span>
								{hasPeriodo(item.periodo) ? (
									<span className='inline-flex items-center self-start px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold'>
										{formatPeriodo(item.periodo)}
									</span>
								) : (
									<span className='text-gray-400 text-sm font-medium'>---</span>
								)}
							</div>
						))}
			</div>
		</div>
	);
};
