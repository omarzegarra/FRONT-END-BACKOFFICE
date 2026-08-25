import {
	Table,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
} from '@mui/material';
import React from 'react';

export const DetailsProducts = () => {
	return (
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
			<Table>
				<TableHead>
					<TableRow className='bg-[#EBF7FF]'>
						<TableCell className='text-sm sm:text-base font-medium px-6'>
							DETALLE DE PRODUCTOS/SERVICIOS EVALUADOS
						</TableCell>
						<TableCell></TableCell>
						<TableCell></TableCell>
						<TableCell></TableCell>
					</TableRow>
				</TableHead>
			</Table>
		</TableContainer>
	);
};
