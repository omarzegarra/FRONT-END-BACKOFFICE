import { ISelectOptionGlobal } from '@global/interface/select.interface';
import {
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableRow,
} from '@mui/material';

interface Props {
	dataTable?: ISelectOptionGlobal[];
}

const tableData = [
	{ label: 'Nro Doc:', value: '09382243' },
	{ label: 'Tipo de Cliente:', value: 'Natural' },
	{ label: 'Nombres:', value: 'Jose ' },
	{ label: 'Apellidos:', value: 'Perez Minaya' },
	{ label: 'Centro Laboral:', value: '-' },
	{ label: 'Cargo:', value: '-' },
	{ label: 'Fecha registro:', value: '15/12/2024' },
	{ label: 'Email:', value: 'jperezrodr@gmail.com' },
	{ label: 'Estado actual:', value: 'Aprobado final' },
];

export const ProfileCustomerTable = ({ dataTable = tableData }: Props) => {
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
