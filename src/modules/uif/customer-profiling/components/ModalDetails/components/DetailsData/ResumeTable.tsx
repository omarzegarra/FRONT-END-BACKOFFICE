import {
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
} from '@mui/material';

export const ResumeTable = () => {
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
						<TableCell
							align='center'
							className='text-sm sm:text-base font-medium'>
							Resume
						</TableCell>
						<TableCell></TableCell>
						<TableCell></TableCell>
						<TableCell></TableCell>
					</TableRow>
				</TableHead>

				<TableBody>
					<TableRow>
						<TableCell align='center'>Factor Cliente</TableCell>
						<TableCell align='center'>2.37</TableCell>
						<TableCell align='center'>Factor Zona Geográfica</TableCell>
						<TableCell align='center'>1.02</TableCell>
					</TableRow>
					<TableRow>
						<TableCell align='center'>Score Final</TableCell>
						<TableCell
							align='center'
							className='text-red-100'>
							3.39
						</TableCell>
						<TableCell align='center'>Nivel de riesgo</TableCell>
						<TableCell
							align='center'
							className='text-red-100'>
							Muy alto
						</TableCell>
					</TableRow>
				</TableBody>
			</Table>
		</TableContainer>
	);
};
