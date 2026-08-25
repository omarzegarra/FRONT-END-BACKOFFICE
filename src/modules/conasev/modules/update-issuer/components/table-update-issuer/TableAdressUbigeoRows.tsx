import { TableBody, TableCell, TableRow } from '@mui/material';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { Fragment } from 'react';
import { AddressUbigeoDataFormat } from '../../interfaces/response/address-ubigeo-response.interface';
import { useRowSelect } from '@global/providers/RowSelectProvider';
export const TableAdressUbigeoRows = ({
	dataTable,
}: {
	dataTable: AddressUbigeoDataFormat[];
}) => {
	const { handleSelectRow, selectRow } = useRowSelect();

	return (
		<TableBody sx={{ backgroundColor: '#FFFFFF' }}>
			{dataTable?.map((row) => (
				<Fragment key={row.issuerCode}>
					<TableRow>
						<TableCell align='center'>
							<CustomCheckbox
								checked={selectRow.includes(row)}
								onChange={() => handleSelectRow(row)}
							/>
						</TableCell>
						<TableCell align='center'>{row.issuerCode}</TableCell>
						<TableCell align='center'>{row.type}</TableCell>
						<TableCell align='center'>{row.docNumber}</TableCell>
						<TableCell align='center'>{row.address}</TableCell>
						<TableCell align='center'>{row.postalCode}</TableCell>
						<TableCell align='center'>{row.ubigeo}</TableCell>
					</TableRow>
				</Fragment>
			))}
		</TableBody>
	);
};
