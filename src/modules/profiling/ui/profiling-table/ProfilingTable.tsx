import { Box, Skeleton, TableRow } from '@mui/material';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { useProfilingTable } from './useProfilingTable';
import { PROFILING_COLUMNS } from 'modules/profiling/const/columns.const';
import { CircularProgressWithLabel } from '@ui/Atoms/CircularProgressWithLabel/CircularProgressWithLabel';
import { ButtonReportProfile } from '../atoms/ButtonReportProfile';
import { BadgeStatusProfile } from '../atoms/BadgeStatusProfile';

export const ProfilingTable = () => {
	const {
		parentRef,
		virtualizer,
		dataTable,
		isFetchingListProfilings,
		downloadReport,
		userCode,
	} = useProfilingTable();

	return (
		<Box>
			{isFetchingListProfilings ? (
				<Skeleton
					variant='rectangular'
					height={400}
				/>
			) : (
				<CustomTableContainer
					parentRef={parentRef}
					data={virtualizer.getVirtualItems()}>
					<CustomTableHead>
						<TableRow>
							{PROFILING_COLUMNS.map((column, i) => (
								<CustomTableCell
									key={i}
									align='center'
									width='220px'>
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
										backgroundColor: '#FFFFFF',
									}}>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.processId}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.companyName}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.username}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.startDate}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.endDate}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										<div className='flex items-center justify-center'>
											<BadgeStatusProfile status={row.status} />
										</div>
									</CustomTableCell>
									<CustomTableCell
										width='210px'
										align='center'>
										<div className='flex items-center justify-center'>
											<CircularProgressWithLabel value={row.percentageValue} />
										</div>
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										<div
											className={`flex justify-center items-center ${
												row.status === 'PENDIENTE' ? 'invisible opacity-0' : ''
											}`}>
											<ButtonReportProfile
												label='Real'
												onClick={() =>
													downloadReport({
														processId: row.processId,
														report: 'R',
														userCode: +userCode,
													})
												}
											/>
											<ButtonReportProfile
												label='Monitoreo'
												onClick={() =>
													downloadReport({
														processId: row.processId,
														report: 'M',
														userCode: +userCode,
													})
												}
											/>
											<ButtonReportProfile
												label='Auditoria'
												onClick={() =>
													downloadReport({
														processId: row.processId,
														report: 'A',
														userCode: +userCode,
													})
												}
											/>
										</div>
									</CustomTableCell>
								</TableRow>
							);
						})}
					</CustomTableBody>
				</CustomTableContainer>
			)}
		</Box>
	);
};
