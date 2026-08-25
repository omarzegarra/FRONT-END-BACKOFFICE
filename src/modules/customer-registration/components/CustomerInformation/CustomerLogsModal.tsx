import { Box, Skeleton, TableRow } from '@mui/material';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useCustomerLogs } from './useCustomerLogs';
import { TABLE_COLUMS_CUSTOMER_LOGS } from 'modules/customer-registration/consts/table-columns';

interface Props {
	open: boolean;
	onClose: () => void;
}

export const CustomerLogsModal = ({ onClose, open }: Props) => {
	const {
		dataTable,
		parentRef,
		virtualizer,
		isFetchingCustomerLogs,
		setUrlParams,
		totalElements,
		totalPages,
		page,
		size,
	} = useCustomerLogs();

	return (
		<CustomModal
			open={open}
			onClose={onClose}>
			<div className=' text-blue-600 space-y-4'>
				<h3 className='text-2xl sm:text-3xl font-bold'>Tabla de registros</h3>

				{isFetchingCustomerLogs ? (
					<Skeleton
						variant='rectangular'
						height='100px'
					/>
				) : (
					<CustomTableContainer
						parentRef={parentRef}
						data={virtualizer.getVirtualItems()}>
						<CustomTableHead>
							<TableRow>
								{TABLE_COLUMS_CUSTOMER_LOGS.map((column, i) => (
									<CustomTableCell
										key={i}
										align='center'
										width='180px'>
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
											width='200px'
											align='center'>
											{row.fullNameUser}
										</CustomTableCell>
										<CustomTableCell
											width='200px'
											align='center'>
											{row.date}
										</CustomTableCell>
										<CustomTableCell
											width='200px'
											align='center'>
											{row.motive}
										</CustomTableCell>
									</TableRow>
								);
							})}
						</CustomTableBody>
					</CustomTableContainer>
				)}

				<div className='mt-[25px] mb-3 flex justify-between'>
					{!isFetchingCustomerLogs ? (
						<TotalElementSelect
							totalElement={totalElements}
							setUrlParams={setUrlParams}
							size={size}
						/>
					) : (
						<Skeleton
							variant='rectangular'
							width='200px'
							height='50px'
						/>
					)}

					{!isFetchingCustomerLogs ? (
						<PaginationTable
							totalPages={totalPages}
							setUrlParams={setUrlParams}
							pageParams={page}
						/>
					) : (
						<Skeleton
							variant='rectangular'
							width='200px'
							height='50px'
						/>
					)}
				</div>
			</div>
		</CustomModal>
	);
};
