import { TableCell, TableHead, TableRow } from '@mui/material';
import { REPORTS_TABLE_COLUMNS } from '../../const/uif-reports.const';

export const TableUifReportsColums = () => {
	return (
		<TableHead sx={{ backgroundColor: 'skyblue.600' }}>
			<TableRow>
				<TableCell
					align='center'
					sx={{ width: '90px' }}></TableCell>
				{REPORTS_TABLE_COLUMNS.map(({ key, label }) => (
					<TableCell
						key={key}
						align='center'
						sx={{ width: '120px' }}>
						{label}
					</TableCell>
				))}
			</TableRow>
		</TableHead>
	);
};
