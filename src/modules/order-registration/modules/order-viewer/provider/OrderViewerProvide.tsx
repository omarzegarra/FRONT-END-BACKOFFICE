import { useModal } from "@global/hooks/useModal";
import { IModals } from "@global/interface/modals.interface";
import { createContext, useContext, useState } from "react";
import { OrdersFormat } from "../interfaces/get-order-viewer.interface";

interface OrderViewerContextType {
  modalEditQuantity: IModals;
  order: OrdersFormat | null;
  openEditQuantityModal: (order: OrdersFormat) => void;
  closeEditQuantityModal: () => void;
}

const OrderViewerContext = createContext<OrderViewerContextType | null>(null);

export const OrderViewerProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [order, setOrder] = useState<OrdersFormat | null>(null);

  const modalEditQuantity = useModal();

  const openEditQuantityModal = (order: OrdersFormat) => {
    setOrder(order);
    modalEditQuantity.openModal();
  };

  const closeEditQuantityModal = () => {
    setOrder(null);
    modalEditQuantity.closeModal();
  }

  return (
    <OrderViewerContext.Provider
      value={{ modalEditQuantity, order, openEditQuantityModal, closeEditQuantityModal }}
    >
      {children}
    </OrderViewerContext.Provider>
  );
};

export const useOrderViewer = (): OrderViewerContextType => {
  const context = useContext(OrderViewerContext);
  if (!context) {
    throw new Error("useOrderViewer must be used within OrderViewerProvide");
  }
  return context;
};
