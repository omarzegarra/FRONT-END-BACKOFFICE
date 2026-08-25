import { Box, Skeleton, TableRow } from '@mui/material';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { TemplateReadySearch } from 'modules/bookkeeping/components/TemplateReadySearch/TemplateReadySearch';
import { useAccountingEntriesTable } from './useAccountingEntriesTable';
import { COLUMNS_ACCOUNTING_ENTRIES } from '../../const/columns.const';
import { EyeFillIcon } from '@global/icons';
import { ModalPreviewReportAccounting } from '../modal-preview-report-accounting/ModalPreviewReportAccounting';

export const AccountingEntriesTable = () => {
	const {
		parentRef,
		virtualizer,
		dataTable,
		selectRow,
		resetSelectRow,
		isFetchingDataTable,
		setUrlParams,
		totalElements,
		totalPages,
		page,
		size,
		modalDetails,
		currentContext,
		setCurrentContext,
		bodyRequest
	} = useAccountingEntriesTable();

	return (
		<Box>

			<ModalPreviewReportAccounting
				open={modalDetails.open}
				onClose={modalDetails.closeModal}
				context={currentContext}
			/>


			{dataTable.length === 0 ? (
				<TemplateReadySearch
					title='Empieza tu búsqueda'
					desc='Usa los filtros y presiona buscar para ver los registros contables que han sido cerrados.'
				/>
			) : (
				<>
					{isFetchingDataTable ? (
						<Skeleton
							variant='rectangular'
							height='400px'
						/>
					) : (
						<CustomTableContainer
							parentRef={ parentRef }
							data={ dataTable }>
							<CustomTableHead>
								<TableRow>

									{COLUMNS_ACCOUNTING_ENTRIES.map((column, i) => (
										<CustomTableCell
											key={column.key}
											align='center'
											width='270px'>
											{column.label}
										</CustomTableCell>
									))}
								</TableRow>
							</CustomTableHead>
							<CustomTableBody>
								{dataTable.map((row, index) => (

									// return (
										<TableRow
											// data-index={virtualRow.index}
											key={index}
											ref={virtualizer.measureElement}
											sx={{
												backgroundColor: !selectRow.includes(row) ? '#FFFFFF' : '#d2e3f6',
											}}>
											<CustomTableCell
												width='270px'
												align='center'>
												{row.codSubG}
											</CustomTableCell>

											<CustomTableCell
												width='270px'
												align='center'>
												{row.nomEmp}
											</CustomTableCell>

											<CustomTableCell
												width='270px'
												align='center'>
												{row.ruc}
											</CustomTableCell>
											<CustomTableCell
												width='270px'
												align='center'>
												{row.dirEmp}
											</CustomTableCell>
											<CustomTableCell
												width='270px'
												align='center'>
												{row.libreria}
											</CustomTableCell>
											<CustomTableCell
												width='270px'
												align='center'>
												{row.closingPeriod}
											</CustomTableCell>
											<CustomTableCell
												width='270px'
												align='center'>

												<EyeFillIcon
													className='text-blue-400 cursor-pointer'
													onClick={() =>{ 
														setCurrentContext({
															companyName: row.nomEmp,
															companyCode: row.codEmp,
															periodo: bodyRequest?.dateFrom || "",
														});
														modalDetails.openModal() 
													}}
												/>
												
											</CustomTableCell>
										</TableRow>
									// );
								))}
							</CustomTableBody>
						</CustomTableContainer>
					)}

					<div className='mt-[25px] mb-3 flex justify-between'>
						{isFetchingDataTable ? (
							<Skeleton
								variant='rectangular'
								width='400px'
								height={48}
							/>
						) : (
							<TotalElementSelect
								totalElement={totalElements}
								size={size}
								lastOpntion={totalElements}
								clearRowSelect={resetSelectRow}
								setUrlParams={setUrlParams}
							/>
						)}
						{isFetchingDataTable ? (
							<Skeleton
								variant='rectangular'
								width='400px'
								height={48}
							/>
						) : (
							<PaginationTable
								totalPages={totalPages}
								setUrlParams={setUrlParams}
								pageParams={page}
								clearRowSelect={resetSelectRow}
							/>
						)}
					</div>
				</>
			)}
		</Box>
	);
};