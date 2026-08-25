import { ModalIndividualManagement } from './components/ModalIndividualManagement';
import { ModalMultipleManagement } from './components/ModalMultipleManagement';
import { useBoardApprovalProv } from '../provider/BoardApprovalProvider';
import { TYPE_APPROVAL } from '../enum';
import { FilterGerencyApproval } from 'modules/order-registration/ui/components/FilterGerencyApproval';
import { TableGerencyApproval } from './components/Gerency/TableGerencyApproval';

export const GerencyBoardApproval = () => {
	const {
		modalBoardApproval,
		modalMultipleManagement,
		items,
		openModalMultipleManagement,
		clearSelectsItems,
	} = useBoardApprovalProv();

	return (
		<div className='flex flex-col gap-6'>
			{modalBoardApproval.open && (
				<ModalIndividualManagement
					type={TYPE_APPROVAL.GERENCY}
					onClose={modalBoardApproval.closeModal}
					open={modalBoardApproval.open}
				/>
			)}
			{modalMultipleManagement.open && (
				<ModalMultipleManagement
					type={TYPE_APPROVAL.GERENCY}
					onClose={modalMultipleManagement.closeModal}
					open={modalMultipleManagement.open}
				/>
			)}
			<FilterGerencyApproval
				items={items}
				clearSelectsItems={clearSelectsItems}
				openModalMultipleManagement={openModalMultipleManagement}
			/>
			<TableGerencyApproval />
		</div>
	);
};
