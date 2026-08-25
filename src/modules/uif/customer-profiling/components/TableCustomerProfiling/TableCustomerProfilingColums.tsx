import { TableCell, TableHead, TableRow } from '@mui/material';
import { CLIENT_TABLE_COLUMNS } from '../../const/columns.const';

export const TableCustomerProfilingColums = () => {
	return (
		<TableHead sx={{ backgroundColor: 'skyblue.600' }}>
			<TableRow>
				<TableCell
					align='center'
					sx={{ width: '90px' }}></TableCell>
				{CLIENT_TABLE_COLUMNS.map(({ key, label }) => (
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
