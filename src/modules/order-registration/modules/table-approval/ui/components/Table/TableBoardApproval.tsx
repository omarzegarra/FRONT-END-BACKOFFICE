import { Skeleton, TableRow } from '@mui/material';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { BOARD_APPROVAL_COLUMNS } from '../../../const';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CellsTableBoardApproval } from './CellsTableBoardApproval';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { useTableBoardApproval } from '../../../hooks/Table/useTableBoardApproval';

export const TableBoardApproval = () => {
	const {
		selectAllItem,
		items,
		selectItem,
		openModalBoardApproval,
		dataTable,
		isFetchingOrderApproval,
		parentRef,
		setUrlParams,
		totalElements,
		totalPage,
		urlParams,
		virtualizer,
		clearSelectsItems,
	} = useTableBoardApproval();

	return (
		<div className='space-y-3'>
			{isFetchingOrderApproval ? (
				<Skeleton
					variant='rectangular'
					height={400}
				/>
			) : (
				<CustomTableContainer
					data={virtualizer.getVirtualItems()}
					parentRef={parentRef}>
					<CustomTableHead>
						<TableRow>
							<CustomTableCell
								width='50px'
								align='center'>
								<CustomCheckbox
									onChange={() => selectAllItem(dataTable)}
									checked={
										items.length === dataTable.length && dataTable.length > 0
									}
								/>
							</CustomTableCell>
							{BOARD_APPROVAL_COLUMNS.map((col) => (
								<CustomTableCell
									align='center'
									width='200px'
									key={col.id}>
									{col.label}
								</CustomTableCell>
							))}
							<CustomTableCell
								width='260px'
								align='center'>
								Aprobación
							</CustomTableCell>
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
										backgroundColor: '#FFF',
									}}>
									<CellsTableBoardApproval
										items={items}
										selectItem={selectItem}
										item={row}
										openModalBoardApproval={openModalBoardApproval}
									/>
								</TableRow>
							);
						})}
					</CustomTableBody>
				</CustomTableContainer>
			)}
			{isFetchingOrderApproval ? (
				<Skeleton
					variant='rectangular'
					height={50}
				/>
			) : (
				<div className='flex justify-between'>
					<TotalElementSelect
						totalElement={totalElements}
						setUrlParams={setUrlParams}
						size={urlParams.size}
						clearRowSelect={clearSelectsItems}
					/>
					<PaginationTable
						totalPages={totalPage}
						setUrlParams={setUrlParams}
						pageParams={urlParams.page}
						clearRowSelect={clearSelectsItems}
					/>
				</div>
			)}
		</div>
	);
};
