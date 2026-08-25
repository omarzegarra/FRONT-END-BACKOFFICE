import { Box, Skeleton, TableRow } from '@mui/material';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { useCustomerManageTable } from './useCustomerManageTable';
import { CUSTOMER_MANAGE_COLUMNS } from '../../const/customer-manage.const';
import { EyeIcon } from '@global/icons';
import { BadgeStatusRow } from '../BadgeStatusRow/BadgeStatusRow';
import { ModalViewChat } from '../ModalViewChat/ModalViewChat';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';

export const CustomerManageTable = () => {
	const {
		parentRef,
		virtualizer,
		dataTable,
		modalViewChatMethods,
		currentCustomer,
		setUrlParams,
		totalElements,
		totalPages,
		page,
		size,
		isFetching
	} = useCustomerManageTable();

	return (
		<Box>
			{currentCustomer && (
				<ModalViewChat
					data={currentCustomer}
					onClose={modalViewChatMethods.closeModal}
					open={modalViewChatMethods.open}
				/>
			)}
			{isFetching ? (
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
						{CUSTOMER_MANAGE_COLUMNS.map((column, i) => (
							<CustomTableCell
								key={i}
								align='center'
								width='250px'>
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
									{row.clientCode}
								</CustomTableCell>
								<CustomTableCell
									width='250px'
									align='center'>
									{row.fullName}
								</CustomTableCell>
								<CustomTableCell
									width='250px'
									align='center'>
									{row.documentNumber}
								</CustomTableCell>
								<CustomTableCell
									width='250px'
									align='center'>
									{row.phoneNumber}
								</CustomTableCell>
								<CustomTableCell
									width='250px'
									align='center'>
									{row.email}
								</CustomTableCell>
								<CustomTableCell
									width='250px'
									align='center'>
									{row.lastInteraction}
								</CustomTableCell>
								<CustomTableCell
									width='250px'
									align='center'>
									{row.assigned}
								</CustomTableCell>
								<CustomTableCell
									width='250px'
									align='center'>
									<div className='flex justify-center'>
										<BadgeStatusRow status={row.state} />
									</div>
								</CustomTableCell>
								<CustomTableCell
									width='250px'
									align='center'>
									<div
										className='flex items-center gap-2 justify-center cursor-pointer text-blue-200 font-medium'
										onClick={() => modalViewChatMethods.openModal(row)}>
										<EyeIcon />
										<span className='block'>Ver chat</span>
									</div>
								</CustomTableCell>
							</TableRow>
						);
					})}
				</CustomTableBody>
			</CustomTableContainer>
			)}
			<div className='mt-[25px] mb-3 flex justify-between'>
				<TotalElementSelect
					totalElement={totalElements}
					setUrlParams={setUrlParams}
					lastOpntion={totalElements}
					size={size}
				/>
				<PaginationTable
					totalPages={totalPages}
					setUrlParams={setUrlParams}
					//pageParams={1}
					pageParams={page}
				/>
			</div>
		</Box>
	);
};
