import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { ButtonActionBoardApproval } from '../ButtonActionBoardApproval';

import {
	IOrderApprovalFormat,
	ModalApprovalType,
} from 'modules/order-registration/interface/approval.interface';

interface IBoardApprovalProps {
	item: IOrderApprovalFormat;
	items: IOrderApprovalFormat[];
	selectItem: (items: any) => void;
	openModalBoardApproval: (item: any, type: ModalApprovalType) => void;
}

export const CellsTableBoardApproval = ({
	item,
	selectItem,
	items,
	openModalBoardApproval,
}: IBoardApprovalProps) => {
	return (
		<>
			<CustomTableCell
				width='50px'
				align='center'>
				<CustomCheckbox
					onChange={() => selectItem(item)}
					checked={items.includes(item)}
				/>
			</CustomTableCell>
			<CustomTableCell
				width='200px'
				align='center'>
				{item.status}
			</CustomTableCell>
			{/*
			<CustomTableCell
				width='200px'
				align='center'>
				{item.reasonDescription}
			</CustomTableCell>
			*/}
			<CustomTableCell
				width='200px'
				align='center'>
				{item.orderNumber}
			</CustomTableCell>
			<CustomTableCell
				width='200px'
				align='center'>
				{item.clientCode}
			</CustomTableCell>
			<CustomTableCell
				width='200px'
				align='center'>
				{item.entryDate}
			</CustomTableCell>
			<CustomTableCell
				width='200px'
				align='center'>
				{item.expirationDate}
			</CustomTableCell>
			<CustomTableCell
				width='200px'
				align='center'>
				{item.market}
			</CustomTableCell>
			<CustomTableCell
				width='200px'
				align='center'>
				{item.operation}
			</CustomTableCell>
			<CustomTableCell
				width='200px'
				align='center'>
				{item.user}
			</CustomTableCell>
			<CustomTableCell
				width='200px'
				align='center'>
				{item.orderEntryOfficer}
			</CustomTableCell>
			<CustomTableCell
				width='200px'
				align='center'>
				{item.observation}
			</CustomTableCell>
			<CustomTableCell
				align='center'
				width='260px'>
				<div className='flex items-center justify-center gap-x-2'>
					<ButtonActionBoardApproval
						onClick={() => openModalBoardApproval(item, 'approve')}
						typeButtonAction='approve'
					/>
					<ButtonActionBoardApproval
						onClick={() => openModalBoardApproval(item, 'reject')}
						typeButtonAction='reject'
					/>
				</div>
			</CustomTableCell>
		</>
	);
};
