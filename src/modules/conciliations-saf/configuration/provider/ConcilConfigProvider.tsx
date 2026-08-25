import { useModal } from "@global/hooks/useModal";
import { IModals } from "@global/interface/modals.interface";
import { createContext, useContext } from "react";

interface ConcilConfigContextType {
    modalRulesInfo: IModals;
    openModalRulesInfo: () => void;
}

const ConcilConfigContext = createContext<ConcilConfigContextType | null>(
    null,
);

export const ConcilConfigProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    
    const modalRulesInfo = useModal();

    const openModalRulesInfo = () => {
        modalRulesInfo.openModal();
    }

    const closeModalRulesInfo = () => {
        modalRulesInfo.closeModal()
    }


    return (
        <ConcilConfigContext.Provider
            value={{
                modalRulesInfo: {
                    ...modalRulesInfo,
                    closeModal: closeModalRulesInfo
                },
                openModalRulesInfo,
                
            }}
        >
            {children}
        </ConcilConfigContext.Provider>
    )
}

export const useConcilConfigContext = (): ConcilConfigContextType => {
    const context = useContext(ConcilConfigContext);

    if (!context) {
        throw new Error(
            'useRegisterApplication must be used within a RegisterOrdersProvider',
        );
    }
    return context;
}