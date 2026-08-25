'use client';

import React from 'react';
import { Skeleton, Table, TableContainer } from '@mui/material';
import { TableAdressUbigeoRows } from './TableAdressUbigeoRows';
import { TableAdressUbigeoColumns } from './TableAdressUbigeoColumns';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { useTableAddressUbigeo } from '../../hooks/useTableAddressUbigeo';

export const TableAdressUbigeo = () => {
	const {
		dataTableAddress,
		isFetchingAddress,
		page,
		setUrlParams,
		size,
		totalElements,
		totalPages,
		resetSelectRow,
	} = useTableAddressUbigeo();

	return (
		<React.Fragment>
			{isFetchingAddress ? (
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
						<TableAdressUbigeoColumns dataTable={dataTableAddress} />
						<TableAdressUbigeoRows dataTable={dataTableAddress} />
					</Table>
				</TableContainer>
			)}

			<div className='mt-[25px] mb-3 flex justify-between'>
				{isFetchingAddress ? (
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
		</React.Fragment>
	);
};
