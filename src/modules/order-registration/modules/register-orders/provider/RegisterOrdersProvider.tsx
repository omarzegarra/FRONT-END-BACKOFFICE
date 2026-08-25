import { useModal } from '@global/hooks/useModal';
import { IModals } from '@global/interface/modals.interface';
import { IOrderApprovalFormat } from 'modules/order-registration/interface/approval.interface';
import { getCookie, setCookie } from 'cookies-next';
import { createContext, useContext, useEffect, useState } from 'react';

// Cookie de sesión (sin `expires`/`maxAge`): se borra al cerrar el navegador — no persiste
// indefinidamente entre visitas, solo mientras dura la sesión actual, a pedido del usuario.
const TRANSMISSION_COOKIE_KEY = 'isTransmissionActive';

const readTransmissionCookie = (): boolean => {
	const stored = getCookie(TRANSMISSION_COOKIE_KEY);
	if (stored === undefined) return true; // sin cookie previa -> default "Activada"
	return stored === 'true';
};

interface RegisterOrdersContextType {
	modalMassRegistration: IModals;
	modalManageOrder: IModals;
	modalDetailsOrder: IModals;
	modalCancelOrder: IModals;
	order: IOrderApprovalFormat;
	setOrder: (order: IOrderApprovalFormat) => void;
	openModalManageOrder: (order: IOrderApprovalFormat) => void;
	openModalDetailsOrder: (order: IOrderApprovalFormat) => void;
	openModalCancelOrder: (order: IOrderApprovalFormat) => void;
	closeModalManageOrder: () => void;
	isTransmissionActive: boolean;
	toggleTransmission: () => void;
}

const RegisterOrdersContext = createContext<RegisterOrdersContextType | null>(
	null,
);

export const RegisterOrdersProvider = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const [order, setOrder] = useState<IOrderApprovalFormat>(null);
	// Default fijo en SSR (sin acceso a document.cookie) para que coincida con el primer render
	// del cliente y no dispare un hydration mismatch — la cookie real se lee después del montaje.
	const [isTransmissionActive, setIsTransmissionActive] = useState(true);

	useEffect(() => {
		setIsTransmissionActive(readTransmissionCookie());
	}, []);

	const toggleTransmission = () =>
		setIsTransmissionActive((prev) => {
			const next = !prev;
			setCookie(TRANSMISSION_COOKIE_KEY, String(next));
			return next;
		});

	const modalMassRegistration = useModal();
	const modalManageOrder = useModal();
	const modalDetailsOrder = useModal();
	const modalCancelOrder = useModal();

	const openModalManageOrder = (order: IOrderApprovalFormat) => {
		setOrder(order);
		modalManageOrder.openModal();
	};

	const closeModalManageOrder = () => {
		modalManageOrder.closeModal();
		setOrder(null);
	};

	const openModalDetailsOrder = (order: IOrderApprovalFormat) => {
		setOrder(order);
		modalDetailsOrder.openModal();
	};

	const closeModalDetailsOrder = () => {
		modalDetailsOrder.closeModal();
		setOrder(null);
	};

	const openModalCancelOrder = (order: IOrderApprovalFormat) => {
		setOrder(order);
		modalCancelOrder.openModal();
	};

	const closeModalCancelOrder = () => {
		modalCancelOrder.closeModal();
		setOrder(null);
	};

	return (
		<RegisterOrdersContext.Provider
			value={{
				modalMassRegistration,
				modalManageOrder: {
					...modalManageOrder,
					closeModal: closeModalManageOrder,
				},
				modalDetailsOrder: {
					...modalDetailsOrder,
					closeModal: closeModalDetailsOrder,
				},
				modalCancelOrder: {
					...modalCancelOrder,
					closeModal: closeModalCancelOrder,
				},
				order,
				setOrder,
				openModalManageOrder,
				openModalDetailsOrder,
				openModalCancelOrder,
				closeModalManageOrder,
				isTransmissionActive,
				toggleTransmission,
			}}>
			{children}
		</RegisterOrdersContext.Provider>
	);
};

export const useRegisterOrders = (): RegisterOrdersContextType => {
	const context = useContext(RegisterOrdersContext);
	if (!context) {
		throw new Error(
			'useRegisterOrders must be used within a RegisterOrdersProvider',
		);
	}
	return context;
};
