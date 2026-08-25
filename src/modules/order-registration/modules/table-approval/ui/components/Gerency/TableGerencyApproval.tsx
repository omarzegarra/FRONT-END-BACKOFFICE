import { Skeleton, TableRow } from '@mui/material';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { BOARD_APPROVAL_COLUMNS_GG } from '../../../const';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { useTableGerencyApproval } from '../../../hooks/Gerency/useTableGerencyApproval';
import { CellsTableGerencyBoardApproval } from './CellsTableGerencyBoardApproval';

export const TableGerencyApproval = () => {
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
	} = useTableGerencyApproval();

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
							{BOARD_APPROVAL_COLUMNS_GG.map((col) => (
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
									<CellsTableGerencyBoardApproval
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
					/>
					<PaginationTable
						totalPages={totalPage}
						setUrlParams={setUrlParams}
						pageParams={urlParams.page}
					/>
				</div>
			)}
		</div>
	);
};
