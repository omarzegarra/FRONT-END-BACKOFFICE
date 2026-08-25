import { useBoardApprovalProv } from '../provider/BoardApprovalProvider';
import { ModalIndividualManagement } from './components/ModalIndividualManagement';
import { ModalMultipleManagement } from './components/ModalMultipleManagement';
import { TableBoardApproval } from './components/Table/TableBoardApproval';
import { FilterTableApproval } from 'modules/order-registration/ui/components/FilterTableApproval';

export const BoardApproval = () => {
	const {
		modalBoardApproval,
		modalMultipleManagement,
		items,
		openModalMultipleManagement,
		clearSelectsItems
	} = useBoardApprovalProv();

	return (
		<div className='flex flex-col gap-6'>
			{modalBoardApproval.open && (
				<ModalIndividualManagement
					onClose={modalBoardApproval.closeModal}
					open={modalBoardApproval.open}
				/>
			)}
			{modalMultipleManagement.open && (
				<ModalMultipleManagement
					onClose={modalMultipleManagement.closeModal}
					open={modalMultipleManagement.open}
				/>
			)}
			<FilterTableApproval
				items={items}
				clearSelectsItems={clearSelectsItems}
				openModalMultipleManagement={openModalMultipleManagement}
			/>
			<TableBoardApproval />
		</div>
	);
};
