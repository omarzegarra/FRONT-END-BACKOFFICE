import { Box, TableRow } from '@mui/material';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { useModal } from '@global/hooks/useModal';
import { useRecipientsCampaign } from './useRecipientsCampaign';
import { ModalSelectRecipients } from '../ModalSelectRecipients/ModalSelectRecipients';

const COLUMNS = [
	{ label: 'Celular',      width: '20%' },
	{ label: 'Cliente',      width: '24%' },
	{ label: 'Cód. Cliente', width: '16%' },
	{ label: 'Estado',       width: '14%' },
	{ label: 'Fecha envío',  width: '16%' },
	{ label: 'Acciones',     width: '10%' },
];

interface Props {
	campaignId: number;
}

export const RecipientsCampaign = ({ campaignId }: Props) => {
	const selectModal = useModal();

	const {
		dataTable,
		parentRef,
		virtualizer,
		isFetching,
		totalPages,
		totalElements,
		page,
		setPage,
		removeClient,
		isRemoving,
		addClients,
		isAdding,
	} = useRecipientsCampaign(campaignId);

	const handleAdd = (clients: any[]) => {
		addClients(clients, {
			onSuccess: () => selectModal.closeModal(),
		});
	};

	return (
		<Box>
			<ModalSelectRecipients
				open={selectModal.open}
				onClose={selectModal.closeModal}
				onAdd={handleAdd}
				isPending={isAdding}
			/>

			<div className='flex items-center justify-between mb-3'>
				<span className='text-sm text-gray-500'>
					{totalElements} destinatario(s)
				</span>
				<button
					onClick={selectModal.openModal}
					className='px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-colors'>
					+ Agregar destinatarios
				</button>
			</div>

			<CustomTableContainer parentRef={parentRef} data={virtualizer.getVirtualItems()}>
				<CustomTableHead>
					<TableRow style={{ display: 'flex', width: '100%' }}>
						{COLUMNS.map((col, i) => (
							<CustomTableCell key={i} align='center' sx={{ flex: `0 1 ${col.width}` }}>
								{col.label}
							</CustomTableCell>
						))}
					</TableRow>
				</CustomTableHead>
				<CustomTableBody virtualizer={virtualizer}>
					{virtualizer.getVirtualItems().map((virtualRow) => {
						const row = dataTable[virtualRow.index];
						return (
							<TableRow
								data-index={virtualRow.index}
								key={virtualRow.index}
								ref={virtualizer.measureElement}
								style={{
									transform: `translateY(${virtualRow.start}px)`,
									position: 'absolute',
									width: '100%',
									display: 'flex',
									backgroundColor: '#FFFFFF',
								}}>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${COLUMNS[0].width}` }}>
									{row.telefono}
								</CustomTableCell>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${COLUMNS[1].width}` }}>
									{row.nombreCliente ?? '—'}
								</CustomTableCell>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${COLUMNS[2].width}` }}>
									{row.codigoCliente}
								</CustomTableCell>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${COLUMNS[3].width}` }}>
									{row.estado}
								</CustomTableCell>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${COLUMNS[4].width}` }}>
									{row.fechaEnvio
										? (() => {
											const [d, t] = row.fechaEnvio.split('T');
											const [y, m, day] = d.split('-');
											return `${day}/${m}/${y} ${t?.slice(0, 5)}`;
										})()
										: '—'}
								</CustomTableCell>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${COLUMNS[5].width}` }}>
									<button
										disabled={isRemoving}
										onClick={() => removeClient(row.id)}
										className='text-red-500 text-xs underline hover:text-red-700 disabled:opacity-50'>
										Eliminar
									</button>
								</CustomTableCell>
							</TableRow>
						);
					})}
				</CustomTableBody>
			</CustomTableContainer>

			<div className='mt-[25px] mb-3 flex justify-between'>
				<TotalElementSelect
					totalElement={totalElements}
					setUrlParams={() => {}}
					size={50}
				/>
				<PaginationTable
					totalPages={totalPages}
					setUrlParams={({ page: p }) => setPage((p as number) - 1)}
					pageParams={page + 1}
				/>
			</div>
		</Box>
	);
};
