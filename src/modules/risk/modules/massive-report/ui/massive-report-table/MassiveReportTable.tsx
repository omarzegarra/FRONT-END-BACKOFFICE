import { Box, Skeleton, TableCell, TableRow } from '@mui/material';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { useMassiveReportTable } from './useMassiveReportTable';
import { EVALUATION_REPORT_COLUMNS } from '../../const/colums.const';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { DownloadIcon } from '@global/icons/DownloadIcon';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';

export const MassiveReportTable = () => {
	const {
		parentRef,
		virtualizer,
		dataTable,
		isFetchingDataTable,
		setUrlParams,
		totalElements,
		totalPages,
		page,
		size,
		handleSelectRow,
		selectRow,
		resetSelectRow,
		onDownloadIndividualReport,
	} = useMassiveReportTable();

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
							<TableCell
								align='center'
								width='200px'></TableCell>

							{EVALUATION_REPORT_COLUMNS.map((column, i) => (
								<CustomTableCell
									key={i}
									align='center'
									width='200px'>
									{column.label}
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
										width='270px'
										align='center'>
										<CustomCheckbox
											checked={selectRow.includes(row)}
											onChange={() => handleSelectRow(row)}
										/>
									</CustomTableCell>
									<CustomTableCell
										width='270px'
										align='center'>
										{row.user}
									</CustomTableCell>

									<CustomTableCell
										width='270px'
										align='center'>
										{row.totalRecords}
									</CustomTableCell>

									<CustomTableCell
										width='270px'
										align='center'>
										{row.evaluationDate}
									</CustomTableCell>
									<CustomTableCell
										width='270px'
										align='center'>
										{row.statusName}
									</CustomTableCell>
									<CustomTableCell
										width='270px'
										align='center'>
										{row.evaluationDate}
									</CustomTableCell>
									<CustomTableCell
										width='270px'
										align='center'>
										<DownloadIcon
											fill='#14205B'
											className='cursor-pointer'
											onClick={() => onDownloadIndividualReport(row.id)}
										/>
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
