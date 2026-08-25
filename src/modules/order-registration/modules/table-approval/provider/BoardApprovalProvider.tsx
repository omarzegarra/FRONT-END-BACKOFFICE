import { useModal } from '@global/hooks/useModal';
import { IModals } from '@global/interface/modals.interface';
import {
	IOrderApprovalFormat,
	ModalApprovalType,
} from 'modules/order-registration/interface/approval.interface';
import { createContext, useContext, useState } from 'react';
interface BoardApprovalContextType {
	items: any[];
	item: any | null;
	selectItem: (items: any) => void;
	selectAllItem: (items: any[]) => void;
	openModalBoardApproval: (item: any, type: ModalApprovalType) => void;
	modalBoardApproval: IModals;
	modalMultipleManagement: IModals;
	typeModal: ModalApprovalType;
	openModalMultipleManagement: (type: ModalApprovalType) => void;
	clearSelectsItems: () => void;
}

const BoardApprovalContext = createContext<BoardApprovalContextType | null>(
	null,
);

export const BoardApprovalProvider = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const [items, setItems] = useState<any[]>([]);
	const [item, setItem] = useState<any | null>(null);
	const [typeModal, setTypeModal] = useState<ModalApprovalType>('approve');

	const modalBoardApproval = useModal();
	const modalMultipleManagement = useModal();

	const openModalBoardApproval = (item: any, type: ModalApprovalType) => {
		setItem(item);
		setTypeModal(type);
		modalBoardApproval.openModal();
	};

	const openModalMultipleManagement = (type: ModalApprovalType) => {
		setTypeModal(type);
		modalMultipleManagement.openModal();
	};

	const selectAllItem = (it: any[]) => {
		const itemsBase = JSON.stringify(items);
		const newItems = JSON.stringify(it);
		if (itemsBase === newItems) {
			console.log('All items are already selected');
			setItems([]);
		} else {
			console.log('Selecting all items');
			setItems(it);
		}
	};

	const selectItem = (item: IOrderApprovalFormat) => {
		setItem(null);
		const isExists = items.includes(item);
		if (isExists) {
			setItems(items.filter((it) => it.orderNumber !== item.orderNumber));
		} else {
			setItems([...items, item]);
		}
	};

	const clearSelectsItems = () => setItems([]);

	return (
		<BoardApprovalContext.Provider
			value={{
				items,
				selectItem,
				selectAllItem,
				item,
				openModalBoardApproval,
				modalBoardApproval,
				typeModal,
				modalMultipleManagement,
				openModalMultipleManagement,
				clearSelectsItems,
			}}>
			{children}
		</BoardApprovalContext.Provider>
	);
};

export const useBoardApprovalProv = (): BoardApprovalContextType => {
	const context = useContext(BoardApprovalContext);
	if (!context) {
		throw new Error(
			'useBoardApproval must be used within a BoardApprovalProvider',
		);
	}
	return context;
};
