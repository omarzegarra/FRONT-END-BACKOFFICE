import { Table, TableContainer } from '@mui/material';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import React from 'react';
import { TableCustomerProfilingColums } from './TableCustomerProfilingColums';
import { TableCustomerProfilingRows } from './TableCustomerProfilingRows';

export const TableCustomerProfiling = () => {
	return (
		<>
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
					<TableCustomerProfilingColums />
					<TableCustomerProfilingRows />
				</Table>
			</TableContainer>

			<div className='mt-[25px] mb-3 flex justify-between'>
				<TotalElementSelect
					totalElement={10}
					setUrlParams={() => {}}
					size={10}
				/>
				<PaginationTable
					totalPages={10}
					setUrlParams={() => {}}
					pageParams={1}
				/>
			</div>
		</>
	);
};
