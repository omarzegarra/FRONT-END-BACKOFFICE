import { useModal } from "@global/hooks/useModal";
import { IModals } from "@global/interface/modals.interface";
import { createContext, useContext, useState } from "react";

interface PuntosAgendaContextType {
    modalAddPuntoAgenda: IModals;
    modalEditPuntoAgenda: IModals;
    modalDeletePuntoAgenda: IModals;
    openModalEditPuntoAgenda: (idPuntoAgenda: string) => void;
    selectedPuntoAgendaId: string | null | undefined;
    openModalDeletePuntoAgenda: (idPuntoAgenda: string) => void;
}

const PuntosAgendaContext = createContext<PuntosAgendaContextType | null>(
    null,
);

export const PuntosAgendaProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const modalAddPuntoAgenda = useModal();
    const modalEditPuntoAgenda = useModal();
    const modalDeletePuntoAgenda = useModal();
    const [selectedPuntoAgendaId, setSelectedPuntoAgendaId] = useState<string | null>();

    const openModalEditPuntoAgenda = (idPuntoAgenda: string) => {
        setSelectedPuntoAgendaId(idPuntoAgenda);
        modalEditPuntoAgenda.openModal();
    }

    const closeModalEditPuntoAgenda = () => {
        setSelectedPuntoAgendaId(null);
        modalEditPuntoAgenda.closeModal();
    }

    const closeModalDeletePuntoAgenda = () => {
        setSelectedPuntoAgendaId(null);
        modalDeletePuntoAgenda.closeModal();
    }

    const openModalDeletePuntoAgenda = (idPuntoAgenda: string) => {
        setSelectedPuntoAgendaId(idPuntoAgenda);
        modalDeletePuntoAgenda.openModal();
    }

    return (
        <PuntosAgendaContext.Provider
            value={{
                modalAddPuntoAgenda,
                modalEditPuntoAgenda: {
                    ...modalEditPuntoAgenda,
                    closeModal: closeModalEditPuntoAgenda 
                },
                openModalEditPuntoAgenda,
                selectedPuntoAgendaId,
                modalDeletePuntoAgenda: {
                    ...modalDeletePuntoAgenda,
                    closeModal: closeModalDeletePuntoAgenda
                },
                openModalDeletePuntoAgenda
            }}
        >
            {children}
        </PuntosAgendaContext.Provider>
    )
}

export const usePuntosAgendaContext = (): PuntosAgendaContextType => {
    const context = useContext(PuntosAgendaContext);

    if (!context) {
        throw new Error(
            'usePuntosAgendaContext must be used within a PuntosAgendaProvider',
        );
    }
    return context;
}