import { FacturaSire } from 'modules/accounting/interfaces/request/purcharse.request.interface';
import { ButtonAccounting } from 'modules/accounting/components/ButtonAccounting';

interface Filters {
	filtroSerie: string;
	filtroNroComprobante: string;
	filtroRucProveedor: string;
	soloNoEnAs400: boolean;
}

interface Props {
	facturas: FacturaSire[];
	totalFiltered: number;
	totalFacturas: number;
	currentPage: number;
	totalPages: number;
	pageSize: number;
	goToPage: (page: number) => void;
	hasSelection: boolean;
	allSelected: boolean;
	pageSelected: boolean;
	isPendingAction: boolean;
	filters: Filters;
	setFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
	clearFilters: () => void;
	isFacturaSelected: (factura: FacturaSire) => boolean;
	toggleSelectAll: () => void;
	toggleSelectPage: () => void;
	toggleFactura: (factura: FacturaSire) => void;
	selectedCount: number;
	onDescargarXml: () => void;
	onDescargarCdr: () => void;
	onDescargarPdf: () => void;
	onDescargarDetraccion: () => void;
	isDetraccionBlocked: boolean;
	onGenerarReporte: () => void;
	onClose: () => void;
	isPendingFetch: boolean;
}

const formatDecimal = (value: string) => {
	const num = Number(value);
	return Number.isFinite(num) ? num.toFixed(2) : value;
};

const COLUMNS = [
	{ key: 'rucProveedor', label: 'RUC Proveedor' },
	{ key: 'razonSocial', label: 'Razón Social' },
	{ key: 'tipoComprobante', label: 'Tipo CP.' },
	{ key: 'serie', label: 'Serie' },
	{ key: 'nroComprobante', label: 'Nro. Comprobante' },
	{ key: 'fechaEmision', label: 'F. Emisión' },
	{ key: 'moneda', label: 'Moneda' },
	{ key: 'total', label: 'Total' },
] as const;

export const FacturasSireSection = ({
	facturas,
	totalFiltered,
	totalFacturas,
	currentPage,
	totalPages,
	pageSize,
	goToPage,
	hasSelection,
	allSelected,
	pageSelected,
	isPendingAction,
	filters,
	setFilter,
	clearFilters,
	isFacturaSelected,
	toggleSelectAll,
	toggleSelectPage,
	toggleFactura,
	selectedCount,
	onDescargarXml,
	onDescargarCdr,
	onDescargarPdf,
	onDescargarDetraccion,
	isDetraccionBlocked,
	onGenerarReporte,
	onClose,
}: Props) => {
	const safePage = currentPage ?? 0;
	const safeSize = pageSize ?? 1;
	const safeTotal = totalFiltered ?? 0;

	const fromItem = safeTotal === 0 ? 0 : safePage * safeSize + 1;
	const toItem = Math.min(safeTotal, (safePage + 1) * safeSize);

	const pageSelectedCount = facturas.filter(isFacturaSelected).length;

	return (
		<div className='border-t-2 border-dashed border-[#1164E7] mt-2'>
			<header className='py-2 text-center text-[#1164E7] font-bold border-b-2 border-b-[#1164E7] text-sm sm:text-base'>
				<h2>Facturas SIRE - Seleccione comprobantes</h2>
			</header>

			<div className='p-2 sm:p-8 flex flex-col gap-4'>
				<div className='grid grid-cols-2 lg:grid-cols-6 gap-3'>
					<ButtonAccounting
						type='button'
						label='Descargar XML'
						disabled={!hasSelection || isPendingAction}
						onClick={onDescargarXml}
					/>
					<ButtonAccounting
						type='button'
						label='Descargar CDR'
						disabled={!hasSelection || isPendingAction}
						onClick={onDescargarCdr}
					/>
					<ButtonAccounting
						type='button'
						label='Descargar PDF'
						disabled={!hasSelection || isPendingAction}
						onClick={onDescargarPdf}
					/>
					<ButtonAccounting
						type='button'
						label='Descargar Detracción'
						disabled={isPendingAction || isDetraccionBlocked}
						onClick={onDescargarDetraccion}
					/>
					<ButtonAccounting
						type='button'
						label='RCE Sunat'
						disabled={isPendingAction}
						onClick={onGenerarReporte}
					/>
					<ButtonAccounting
						type='button'
						label='Ocultar lista'
						className='!bg-gray-500 hover:!bg-gray-600'
						disabled={isPendingAction}
						onClick={onClose}
					/>
				</div>

				<div className='border border-blue-200 rounded p-3 bg-blue-50'>
					<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 items-end'>
						<div className='flex flex-col gap-1'>
							<label className='text-xs text-gray-600'>Serie</label>
							<input
								type='text'
								value={filters.filtroSerie}
								onChange={(e) => setFilter('filtroSerie', e.target.value)}
								className='border border-gray-300 rounded px-2 py-1.5 text-sm bg-white text-black'
							/>
						</div>
						<div className='flex flex-col gap-1'>
							<label className='text-xs text-gray-600'>Nro. Comprobante</label>
							<input
								type='text'
								value={filters.filtroNroComprobante}
								onChange={(e) => setFilter('filtroNroComprobante', e.target.value)}
								className='border border-gray-300 rounded px-2 py-1.5 text-sm bg-white text-black'
							/>
						</div>
						<div className='flex flex-col gap-1'>
							<label className='text-xs text-gray-600'>RUC Proveedor</label>
							<input
								type='text'
								value={filters.filtroRucProveedor}
								onChange={(e) => setFilter('filtroRucProveedor', e.target.value)}
								className='border border-gray-300 rounded px-2 py-1.5 text-sm bg-white text-black'
							/>
						</div>
						<label className='flex items-center gap-2 text-sm text-gray-700 py-1.5'>
							<input
								type='checkbox'
								checked={filters.soloNoEnAs400}
								onChange={(e) => setFilter('soloNoEnAs400', e.target.checked)}
								className='w-4 h-4 cursor-pointer'
							/>
							Facturas Faltantes
						</label>
						<div className='flex gap-2'>
							<ButtonAccounting
								type='button'
								label='Limpiar'
								className='!bg-gray-500 hover:!bg-gray-600'
								disabled={isPendingAction}
								onClick={clearFilters}
							/>
						</div>
					</div>
				</div>

				<div className='flex flex-wrap items-center justify-between gap-2 text-sm'>
					<div className='flex items-center gap-2 flex-wrap'>
						{hasSelection ? (
							<>
								<span className='inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-medium text-xs'>
									<span className='w-1.5 h-1.5 rounded-full bg-blue-500 inline-block' />
									{selectedCount} seleccionado{selectedCount !== 1 ? 's' : ''} en total
								</span>
								{pageSelectedCount > 0 && pageSelectedCount < selectedCount && (
									<span className='inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 font-medium text-xs'>
										<span className='w-1.5 h-1.5 rounded-full bg-yellow-500 inline-block' />
										{pageSelectedCount} en esta página
									</span>
								)}
							</>
						) : (
							<span className='text-gray-400 text-xs'>Sin selección</span>
						)}
					</div>
					<span className='text-gray-500 text-xs'>
						{safeTotal === 0
							? '0 registros'
							: `Mostrando ${fromItem}-${toItem} de ${safeTotal}`}
					</span>
				</div>

				<div className='overflow-x-auto border border-gray-200 rounded'>
					<table className='min-w-full text-sm'>
						<thead className='bg-[#1e3a5f] text-white'>
							<tr>
								<th className='px-2 py-2 text-center min-w-[90px]'>
									<div className='flex items-center justify-center gap-2'>
										<label
											className='flex flex-col items-center gap-1 cursor-pointer group'
											title={`Seleccionar / deseleccionar los ${facturas.length} comprobantes de esta página`}>
											<span className='text-[9px] font-bold uppercase tracking-wide text-yellow-300 group-hover:text-yellow-200 transition-colors'>
												Página
											</span>
											<input
												type='checkbox'
												checked={pageSelected}
												onChange={toggleSelectPage}
												className='cursor-pointer w-4 h-4 accent-yellow-400'
											/>
										</label>
										<div className='w-px h-7 bg-white/25 shrink-0' />
										<label
											className='flex flex-col items-center gap-1 cursor-pointer group'
											title='Seleccionar / deseleccionar todos los comprobantes filtrados'>
											<span className='text-[9px] font-bold uppercase tracking-wide text-emerald-300 group-hover:text-emerald-100 transition-colors'>
												Todos
											</span>
											<input
												type='checkbox'
												checked={allSelected}
												onChange={toggleSelectAll}
												className='cursor-pointer w-4 h-4 accent-emerald-400'
											/>
										</label>
									</div>
								</th>
								{COLUMNS.map((col) => (
									<th
										key={col.key}
										className='px-3 py-2 text-left whitespace-nowrap font-medium'>
										{col.label}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{facturas.length === 0 ? (
								<tr>
									<td
										colSpan={COLUMNS.length + 1}
										className='text-center py-8 text-gray-400'>
										No se encontraron facturas
									</td>
								</tr>
							) : (
								facturas.map((factura, index) => {
									const selected = isFacturaSelected(factura);
									return (
										<tr
											key={`${factura.serie}-${factura.nroComprobante}-${index}`}
											className={`border-t border-gray-100 cursor-pointer transition-colors ${selected ? 'bg-blue-50' : 'hover:bg-gray-50'
												}`}
											onClick={() => toggleFactura(factura)}>
											<td className='px-3 py-2 text-center'>
												<input
													type='checkbox'
													checked={selected}
													onChange={() => toggleFactura(factura)}
													onClick={(e) => e.stopPropagation()}
													className='cursor-pointer w-4 h-4'
												/>
											</td>
											{COLUMNS.map((col) => (
												// <td
												// 	key={col.key}
												// 	className={`px-3 py-2 whitespace-nowrap text-gray-700 ${
												// 		col.key === 'total' ? 'text-right' : ''
												// 	}`}>
												// 	{col.key === 'total'
												// 		? formatDecimal(factura[col.key])
												// 		: factura[col.key]}
												// </td>
												<td
													key={col.key}
													className={`px-3 py-2 text-gray-700 ${col.key === 'total' ? 'text-right' : ''
														} ${col.key === 'razonSocial'
															? 'max-w-[200px] truncate'
															: 'whitespace-nowrap'
														}`}
													title={factura[col.key] as string}
												>
													{col.key === 'total'
														? formatDecimal(factura[col.key])
														: factura[col.key]}
												</td>
											))}
										</tr>
									);
								})
							)}
						</tbody>
					</table>
				</div>

				<div className='flex flex-wrap items-center justify-between gap-2 text-sm text-gray-600'>
					<span>
						{totalFiltered === 0
							? '0 registros'
							: `Mostrando ${fromItem}-${toItem} de ${totalFiltered}`}
					</span>
					<div className='flex items-center gap-1'>
						<button
							type='button'
							onClick={() => goToPage(0)}
							disabled={currentPage === 0}
							className='px-2 py-1 border border-gray-300 rounded disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100'>
							«
						</button>
						<button
							type='button'
							onClick={() => goToPage(currentPage - 1)}
							disabled={currentPage === 0}
							className='px-2 py-1 border border-gray-300 rounded disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100'>
							‹
						</button>
						<span className='px-2'>
							Página {currentPage + 1} de {totalPages}
						</span>
						<button
							type='button'
							onClick={() => goToPage(currentPage + 1)}
							disabled={currentPage >= totalPages - 1}
							className='px-2 py-1 border border-gray-300 rounded disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100'>
							›
						</button>
						<button
							type='button'
							onClick={() => goToPage(totalPages - 1)}
							disabled={currentPage >= totalPages - 1}
							className='px-2 py-1 border border-gray-300 rounded disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100'>
							»
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};
