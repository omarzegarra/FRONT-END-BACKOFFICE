import { currencyFormat } from '@global/utils/currencyFormat';
import { TableRow } from '@mui/material';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { IOrderApprovalFormat } from 'modules/order-registration/interface/approval.interface';
import { TYPE_APPROVAL } from '../../../enum';

interface RowMultipleManagementProps {
	item: IOrderApprovalFormat;
	type: TYPE_APPROVAL;
}

export const RowMultipleManagement = ({
	item,
	type,
}: RowMultipleManagementProps) => {
	return (
		<TableRow>
			<CustomTableCell align='center'>{item.type}</CustomTableCell>
			<CustomTableCell align='center'>{item.orderNumber}</CustomTableCell>
			<CustomTableCell align='center'>{item.orderType}</CustomTableCell>
			<CustomTableCell align='center'>{item.securityCode}</CustomTableCell>
			<CustomTableCell align='center'>{item.clientCode}</CustomTableCell>
			{type === TYPE_APPROVAL.TABLE && (
				<>
					<CustomTableCell align='center'>
						{item.quantityTitles}
					</CustomTableCell>
					<CustomTableCell align='center'>
						S/ {currencyFormat(+item.unitPrice)}
					</CustomTableCell>
				</>
			)}
		</TableRow>
	);
};
