import { Box, TableRow } from '@mui/material';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { useDataRecipientsTable } from './useDataRecipientsTable';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';

const COLUMNS = [
	{ label: '',          width: '6%'  },
	{ label: 'Celular',   width: '22%' },
	{ label: 'Cliente',   width: '30%' },
	{ label: 'Tipo Doc',  width: '18%' },
	{ label: 'N° Doc',    width: '24%' },
];

export const DataRecipientsTable = () => {
	const {
		parentRef,
		virtualizer,
		dataTable,
		handleSelectRow,
		toggleSelectAllRows,
		selectRow,
	} = useDataRecipientsTable();

	return (
		<Box>
			<CustomTableContainer
				parentRef={parentRef}
				data={virtualizer.getVirtualItems()}>
				<CustomTableHead>
					<TableRow style={{ display: 'flex', width: '100%' }}>
						<CustomTableCell align='center' sx={{ flex: `0 1 ${COLUMNS[0].width}` }}>
							<CustomCheckbox
								checked={selectRow.length > 0 && selectRow.length === dataTable.length}
								onChange={() => toggleSelectAllRows(dataTable)}
							/>
						</CustomTableCell>
						{COLUMNS.slice(1).map((col, i) => (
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
									backgroundColor: selectRow.includes(row) ? '#EBF3FF' : '#FFFFFF',
								}}>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${COLUMNS[0].width}` }}>
									<CustomCheckbox
										checked={selectRow.includes(row)}
										onChange={() => handleSelectRow(row)}
									/>
								</CustomTableCell>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${COLUMNS[1].width}` }}>
									{row.phone}
								</CustomTableCell>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${COLUMNS[2].width}` }}>
									{row.client}
								</CustomTableCell>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${COLUMNS[3].width}` }}>
									{row.documentType}
								</CustomTableCell>
								<CustomTableCell align='center' sx={{ flex: `0 1 ${COLUMNS[4].width}` }}>
									{row.documentNumber}
								</CustomTableCell>
							</TableRow>
						);
					})}
				</CustomTableBody>
			</CustomTableContainer>

			<div className='mt-[25px] mb-3 flex justify-between'>
				<TotalElementSelect totalElement={10} setUrlParams={() => {}} size={10} />
				<PaginationTable totalPages={10} setUrlParams={() => {}} pageParams={1} />
			</div>
		</Box>
	);
};
