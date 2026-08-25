import { TableCell, TableHead, TableRow } from '@mui/material';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { ADDRESS_UBIGEO_TABLE_COLUMNS } from '../../const/columns.const';
import { AddressUbigeoDataFormat } from '../../interfaces/response/address-ubigeo-response.interface';
import { useRowSelect } from '@global/providers/RowSelectProvider';

export const TableAdressUbigeoColumns = ({
	dataTable,
}: {
	dataTable: AddressUbigeoDataFormat[];
}) => {
	const { toggleSelectAllRows, selectRow } = useRowSelect();

	return (
		<TableHead sx={{ backgroundColor: 'skyblue.600' }}>
			<TableRow>
				<TableCell
					align='center'
					sx={{ width: '90px' }}>
					<CustomCheckbox
						onChange={() => toggleSelectAllRows(dataTable)}
						checked={
							selectRow.length === dataTable.length && selectRow.length > 0
						}
					/>
				</TableCell>
				{ADDRESS_UBIGEO_TABLE_COLUMNS.map(({ key, label }) => (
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
