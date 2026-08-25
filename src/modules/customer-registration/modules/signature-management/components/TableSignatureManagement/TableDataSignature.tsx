import { Skeleton, Table, TableContainer } from '@mui/material';
import { TableSignatureColumns } from './TableSignatureColumns';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { TableSignatureRows } from './TableSignatureRows';
import { useTableSignature } from './useTableSignature';
import { ModalEditSignature } from '../ModalEditSignature/ModalEditSignature';

export const TableDataSignature = () => {
	const {
		setUrlParams,
		totalElements,
		totalPages,
		page,
		size,
		resetSelectRow,
		dataTable,
		isFetchingDataTable,
		handleOpenModal,
		dataModal,
		handleCloseModal,
		openModal,
	} = useTableSignature();

	return (
		<>
			<ModalEditSignature
				dataModal={dataModal}
				onClose={handleCloseModal}
				open={openModal}
			/>

			{isFetchingDataTable ? (
				<Skeleton
					variant='rectangular'
					height={200}
				/>
			) : (
				<TableContainer
					sx={{
						paddingBottom: '20px',
						overflowX: 'auto',
						'&::-webkit-scrollbar': {
							height: '18px',
						},
						'&::-webkit-scrollbar-track': {
							background: '#74C947',
							borderRadius: '10px',
							height: '18px',
						},
						'&::-webkit-scrollbar-thumb': {
							background: '#FFFFFF',
							borderRadius: '20px',
							border: '2px solid transparent',
							backgroundClip: 'content-box',
						},
					}}>
					<Table sx={{ minWidth: 'max-content' }}>
						<TableSignatureColumns />
						<TableSignatureRows
							dataTable={dataTable}
							handleOpenModal={handleOpenModal}
						/>
					</Table>
				</TableContainer>
			)}

			<div className='mt-[25px] mb-3 flex justify-between'>
				{isFetchingDataTable ? (
					<Skeleton
						variant='rectangular'
						width='100%'
						height={48}
					/>
				) : (
					<>
						<TotalElementSelect
							totalElement={totalElements}
							setUrlParams={setUrlParams}
							size={size}
							clearRowSelect={resetSelectRow}
							lastOpntion={totalElements}
						/>
						<PaginationTable
							totalPages={totalPages}
							setUrlParams={setUrlParams}
							pageParams={page}
							clearRowSelect={resetSelectRow}
						/>
					</>
				)}
			</div>
		</>
	);
};
