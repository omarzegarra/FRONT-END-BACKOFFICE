import { Box, Skeleton, TableCell, TableRow } from '@mui/material';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { useRefrendoTable } from './useRefrendoTable';
import { REFRENDO_COLUMNS } from '../../const/columns.const';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { ModalDigitalOrder } from '../ModalDigitalOrder/ModalDigitalOrder';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { FilePreview } from '@ui/Atoms/FilePreview/FilePreview';

export const RefrendoTable = () => {
	const {
		parentRef,
		virtualizer,
		dataTable,
		modalDigitalOrder,
		onSelectRefrendo,
		isFetchingOrders,
		setUrlParams,
		totalElements,
		totalPages,
		urlParams,
		resetRefrendos,
		togleSelectAllRefrendo,
		refrendo,
		modalPreviewFile,
		previewFile,
	} = useRefrendoTable();

	return (
		<Box>
			{modalDigitalOrder.open && (
				<ModalDigitalOrder
					onClose={modalDigitalOrder.closeModal}
					open={modalDigitalOrder.open}
				/>
			)}
			{modalPreviewFile.open && previewFile && (
				<FilePreview
					handleClose={modalPreviewFile.closeModal}
					open={modalPreviewFile.open}
					fileUrl={previewFile}
				/>
			)}

			{isFetchingOrders ? (
				<Skeleton
					variant='rectangular'
					height={450}
				/>
			) : (
				<CustomTableContainer
					parentRef={parentRef}
					data={virtualizer.getVirtualItems()}>
					<CustomTableHead>
						<TableRow>
							<TableCell
								width='100px'
								align='center'>
								<CustomCheckbox
									checked={
										refrendo.length === dataTable.length && dataTable.length > 0
									}
									onChange={() => togleSelectAllRefrendo(dataTable)}
								/>
							</TableCell>

							{REFRENDO_COLUMNS.map((column, i) => (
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
										width='110px'
										align='center'>
										<CustomCheckbox
											checked={refrendo.includes(row)}
											onChange={() => onSelectRefrendo(row)}
										/>
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.orderTypeId}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.issueDate}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.orderNumber}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.policyNumber}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.clientCode}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.clientName}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.certificateStatus === '' ? '-' : row.certificateStatus}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.security}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.totalRecords}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.orderCurrency}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{Number(row.maxValue).toFixed(2)}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.officer}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.status}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.signatureType === '' ? '-' : row.signatureType}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.user}
									</CustomTableCell>
									<CustomTableCell
										width='250px'
										align='center'>
										{row.hasEndorsement && (
											<button
												className='text-blue-700 underline'
												onClick={() =>
													modalPreviewFile.openModal(row.endorsementUri)
												}>
												Ver refrendo
											</button>
										)}
									</CustomTableCell>
								</TableRow>
							);
						})}
					</CustomTableBody>
				</CustomTableContainer>
			)}

			<div className='mt-[25px] mb-3 flex justify-between'>
				{isFetchingOrders ? (
					<Skeleton
						variant='rectangular'
						width='400px'
						height={48}
					/>
				) : (
					<TotalElementSelect
						totalElement={totalElements}
						setUrlParams={setUrlParams}
						size={urlParams.size}
						lastOpntion={totalElements}
						clearRowSelect={resetRefrendos}
					/>
				)}
				{isFetchingOrders ? (
					<Skeleton
						variant='rectangular'
						width='400px'
						height={48}
					/>
				) : (
					<PaginationTable
						totalPages={totalPages}
						setUrlParams={setUrlParams}
						pageParams={urlParams.page}
						clearRowSelect={resetRefrendos}
					/>
				)}
			</div>
		</Box>
	);
};
