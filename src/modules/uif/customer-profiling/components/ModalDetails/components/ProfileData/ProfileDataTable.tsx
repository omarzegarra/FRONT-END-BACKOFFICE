import { ISelectOptionGlobal } from '@global/interface/select.interface';
import {
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableRow,
} from '@mui/material';
import React from 'react';

const tableData = [
	{ label: 'Tipo:', value: 'Inicial' },
	{ label: 'Score final:', value: '3.39' },
	{ label: 'Nivel de Riesgo:', value: 'Muy Alto' },
	{ label: 'Estado:', value: 'SIN PRODUCTOS' },
	{ label: 'Fecha de Registro:', value: '15/12/2024' },
	{ label: 'Motivo:', value: 'PEP' },
];

interface IProfileDataTableProps {
	dataTable?: ISelectOptionGlobal[];
}

export const ProfileDataTable = ({
	dataTable = tableData,
}: IProfileDataTableProps) => {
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
				<TableBody>
					{dataTable.map((row, index) => (
						<TableRow key={index}>
							<TableCell className='text-sm sm:text-base font-medium'>
								{row.label}
							</TableCell>
							<TableCell className='text-sm sm:text-base'>
								{row.value}
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</TableContainer>
	);
};
