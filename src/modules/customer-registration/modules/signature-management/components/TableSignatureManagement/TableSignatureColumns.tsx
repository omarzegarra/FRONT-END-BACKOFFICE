import { TableCell, TableHead, TableRow } from '@mui/material';
import { SIGNATURE_TABLE_COLUMNS } from '../../const/colums.const';

export const TableSignatureColumns = () => {
	return (
		<TableHead sx={{ backgroundColor: 'skyblue.600' }}>
			<TableRow>
				<TableCell
					align='center'
					sx={{ width: '90px' }}></TableCell>

				{SIGNATURE_TABLE_COLUMNS.map(({ key, label }) => (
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
