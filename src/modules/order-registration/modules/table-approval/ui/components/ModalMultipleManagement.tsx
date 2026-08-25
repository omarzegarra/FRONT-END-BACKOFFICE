import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useMoldaMultipleManagement } from '../../hooks/useMoldaMultipleManagement';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { TableRow } from '@mui/material';
import {
	BOARD_MULTIPLE_MANAGEMENT_COLUMNS,
	BOARD_MULTIPLE_MANAGEMENT_COLUMNS_GG,
} from '../../const';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { RowMultipleManagement } from './Table/RowMultipleManagement';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { TYPE_APPROVAL } from '../../enum';

interface IModalMultipleManagementProps {
	open: boolean;
	onClose: () => void;
	type?: TYPE_APPROVAL;
}

export const ModalMultipleManagement = ({
	open,
	onClose,
	type = TYPE_APPROVAL.TABLE,
}: IModalMultipleManagementProps) => {
	const { typeModal, items, onSubmit } = useMoldaMultipleManagement(type);

	const COLUMNS =
		type === TYPE_APPROVAL.TABLE
			? BOARD_MULTIPLE_MANAGEMENT_COLUMNS
			: BOARD_MULTIPLE_MANAGEMENT_COLUMNS_GG;

	return (
		<CustomModal
			open={open}
			onClose={onClose}
			className='max-w-[1000px]'>
			<h3 className='modal-title mt-4'>
				{typeModal === 'approve' ? 'Aprobación' : 'Rechazo'} masiva
			</h3>
			<CustomTableContainer
				classNameTable='table-auto mt-6'
				data={items}>
				<CustomTableHead>
					<TableRow>
						{COLUMNS.map((col) => (
							<CustomTableCell
								align='center'
								key={col.id}>
								{col.label}
							</CustomTableCell>
						))}
					</TableRow>
				</CustomTableHead>
				<CustomTableBody>
					{items.map((item) => (
						<RowMultipleManagement
							key={item.id}
							item={item}
							type={type}
						/>
					))}
				</CustomTableBody>
			</CustomTableContainer>
			<div className='grid grid-cols-1 lg:grid-cols-2 gap-4 mt-3'>
				<CustomButton
					type='button'
					variant='outline'
					sizes='sm'
					onClick={onClose}>
					Cancelar
				</CustomButton>
				<CustomButton
					type='button'
					variant='primary'
					sizes='sm'
					onClick={onSubmit}>
					{typeModal === 'approve' ? 'Aprobar' : 'Rechazar'}
				</CustomButton>
			</div>
		</CustomModal>
	);
};
