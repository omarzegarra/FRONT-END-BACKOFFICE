import { useRowSelect } from '@global/providers/RowSelectProvider';
import { TableCell, TableHead, TableRow } from '@mui/material';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { PATRIMONY_TABLE_COLUMNS } from 'modules/conciliations/const/colums.const';
import { IPatrimonWithAccount } from 'modules/conciliations/interfaces/response/patrimony.interface';
import { useEffect } from 'react';

interface Props {
	dataTablePatrimony: IPatrimonWithAccount[];
}

export const TablePatrimonyColumns = ({dataTablePatrimony}:Props) => {

	const { selectRow, toggleSelectAllRows } = useRowSelect();

	return (
		<TableHead sx={{ backgroundColor: 'skyblue.600' }}>
			<TableRow>
				<TableCell
					align='center'
					sx={{ width: '90px' }}>
						<CustomCheckbox
							onChange={() => toggleSelectAllRows(dataTablePatrimony.flatMap(row => row.accounts))}
							checked={selectRow.length === dataTablePatrimony?.flatMap(row => row.accounts).length && selectRow.length > 0}
						/>
					</TableCell>
				{PATRIMONY_TABLE_COLUMNS.map(({ key, label }) => (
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
