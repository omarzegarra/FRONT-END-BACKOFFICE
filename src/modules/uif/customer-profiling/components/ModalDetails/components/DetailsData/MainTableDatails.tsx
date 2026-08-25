import {
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
} from '@mui/material';
import { MAIN_DETAILS_COLUMNS } from '../../const/colums.const';
import { CLIENT_TABLE_MOCKS } from '../../const/mocks.const';

export const MainTableDatails = () => {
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
						{MAIN_DETAILS_COLUMNS.map((column) => (
							<TableCell
								key={column.key}
								align='center'
								className='text-sm sm:text-base font-medium'>
								{column.label}
							</TableCell>
						))}
					</TableRow>
				</TableHead>

				<TableBody>
					{CLIENT_TABLE_MOCKS.map((row) => (
						<TableRow key={row.criterio}>
							<TableCell align='center'>{row.factor}</TableCell>
							<TableCell align='center'>{row.criterio}</TableCell>
							<TableCell align='center'>{row.factorWeight}</TableCell>
							<TableCell align='center'>{row.criteriaWeight}</TableCell>
							<TableCell align='center'>{row.riskLevel}</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</TableContainer>
	);
};
