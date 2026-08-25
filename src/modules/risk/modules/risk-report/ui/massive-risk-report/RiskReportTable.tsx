import { Box, Skeleton, TableCell, TableRow } from '@mui/material';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { useRiskReportTable } from './useRiskReportTable';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { RISK_REPORT_COLUMNS } from '../../const/risk-report.const';

export const RiskReportTable = () => {
	const {
		parentRef,
		virtualizer,
		dataTable,
		isFetchingDataTable,
		totalElements,
		totalPages,
		handleSelectRow,
		selectRow,
		resetSelectRow,
		toggleSelectAllRows,
		page,
		size,
		setUrlParams,
		orderDirection,
	} = useRiskReportTable();

	return (
		<Box>
			{isFetchingDataTable ? (
				<Skeleton
					variant='rectangular'
					height='400px'
				/>
			) : (
				<CustomTableContainer
					parentRef={parentRef}
					data={virtualizer.getVirtualItems()}>
					<CustomTableHead>
						<TableRow>
							<CustomTableCell
								align='center'
								width='200px'>
								<CustomCheckbox
									checked={selectRow === dataTable}
									onChange={() => toggleSelectAllRows(dataTable)}
								/>
							</CustomTableCell>

							{RISK_REPORT_COLUMNS.map((column, i) => (
								<CustomTableCell
									key={i}
									align='center'
									width='200px'>
									<div className='flex items-center justify-center gap-4'>
										{column.label}

										{column.order && (
											<div className='space-y-1'>
												<div
													className={`w-0 h-0 border-l-[5px] border-r-[5px] border-b-[5px] border-l-transparent border-r-transparent border-b-[#0A3D8D] cursor-pointer`}
													onClick={() =>
														setUrlParams({
															orderColumn: column.key,
															orderDirection: 'ASC',
															page,
															size,
														})
													}></div>

												<div
													className={`w-0 h-0 border-l-[5px] border-r-[5px] border-t-[5px] border-l-transparent border-r-transparent border-t-[#0A3D8D] cursor-pointer`}
													onClick={() =>
														setUrlParams({
															orderColumn: column.key,
															orderDirection: 'DESC',
															page,
															size,
														})
													}></div>
											</div>
										)}
									</div>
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
										backgroundColor: !selectRow.includes(row)
											? '#FFFFFF'
											: '#d2e3f6',
									}}>
									<CustomTableCell
										width='240px'
										align='center'>
										<CustomCheckbox
											checked={selectRow.includes(row)}
											onChange={() => handleSelectRow(row)}
										/>
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
										<span className='block'>{row.documentNumber}</span>
										<span className='block'>{row.businessName}</span>
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
										{row.riskRating}
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
										{row.sbsScore}
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
										{row.unpaidAmount}
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
										{row.averageTerms}
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
										{row.unpaidAmount}
									</CustomTableCell>
									<CustomTableCell
										width='240px'
										align='center'>
										{row.totalAmount}
									</CustomTableCell>
								</TableRow>
							);
						})}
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
						setUrlParams={setUrlParams}
						size={size}
						lastOpntion={totalElements}
						clearRowSelect={resetSelectRow}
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
		</Box>
	);
};
