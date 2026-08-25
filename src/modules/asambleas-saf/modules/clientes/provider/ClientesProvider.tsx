import { useModal } from "@global/hooks/useModal";
import { IModals } from "@global/interface/modals.interface";
import { createContext, useContext, useState } from "react";
import { IGetListClientFormatted, IGetListOfficialsResponse } from "../interface/clients.interface";

interface ClientesContextType {
    modalAddClienteFirmante: IModals;
    modalEditClienteFirmante: IModals;
    modalInfoClienteParticipaciones: IModals;
    openModalEditClienteFirmante: (idPuntoAgenda: string) => void;
    openModalInfoClienteParticipaciones: (idCliente: string) => void;
    selectedClienteFirmanteId: string | null | undefined;
    selectedInfoClienteId: string | null | undefined;
    listClientConfigCP: IGetListClientFormatted[],
    toggleSelectAllRows: (clientsConfigCP: IGetListClientFormatted[]) => void;
    handleSelectClientConfigCP: (clientConfigCP: IGetListClientFormatted) => void;
    resetSelectedClientConfigCP: () => void;
    modalRegisterMassive: IModals;
    openModalRegisterMassive: (listClientConfigCPMassive: IGetListClientFormatted[], funcSelected: IGetListOfficialsResponse) => void;
    listClientConfigCPMassive: IGetListClientFormatted[],
    funcSelected: IGetListOfficialsResponse
}

const ClientesContext = createContext<ClientesContextType | null>(
    null,
);

export const ClientesProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const modalAddClienteFirmante = useModal();
    const modalEditClienteFirmante = useModal();
    const modalInfoClienteParticipaciones = useModal();
    const [selectedClienteFirmanteId, setSelectedClienteFirmanteId] = useState<string | null>();
    const [selectedInfoClienteId, setSelectedInfoClienteId] = useState<string | null>();
    const [listClientConfigCP, setListClientConfigCP] = useState<IGetListClientFormatted[]>([]);
    const modalRegisterMassive = useModal();
    const [funcSelected, setFuncSelected] = useState<IGetListOfficialsResponse>(null);
    const [listClientConfigCPMassive, setListClientConfigCPMassive] = useState<IGetListClientFormatted[]>([]);

    const openModalRegisterMassive = (listClientConfigCPMassive: IGetListClientFormatted[], funcSelected: IGetListOfficialsResponse) => {
        setListClientConfigCPMassive(listClientConfigCPMassive);
        setFuncSelected(funcSelected)
        modalRegisterMassive.openModal();
    }

    const closeModalRegisterMassive = () => {
        setListClientConfigCPMassive(null);
        setFuncSelected(null)
        modalRegisterMassive.closeModal();
    }

    const openModalEditClienteFirmante = (idCliente: string) => {
        setSelectedClienteFirmanteId(idCliente);
        modalEditClienteFirmante.openModal();
    }

    const closeModalEditClienteFirmante = () => {
        setSelectedClienteFirmanteId(null);
        modalEditClienteFirmante.closeModal();
    }

    const openModalInfoClienteParticipaciones = (idCliente: string) => {
        setSelectedInfoClienteId(idCliente);
        modalInfoClienteParticipaciones.openModal();
    }

    const closeModalInfoClienteParticipaciones = () => {
        setSelectedInfoClienteId(null);
        modalInfoClienteParticipaciones.closeModal();
    }

    const handleSelectClientConfigCP = (clientConfigCP: IGetListClientFormatted) => {

        const isFindCustomer = listClientConfigCP.some(
            (cust) => JSON.stringify(cust) === JSON.stringify(clientConfigCP)
        );

        setListClientConfigCP((prev) =>
            isFindCustomer
                ? prev.filter((item) =>
                    item.clientCode !== clientConfigCP.clientCode
                )
                : [...(prev || []), clientConfigCP]
        );

    };

    const toggleSelectAllRows = (clientsConfigCP: IGetListClientFormatted[]) => {
        if (listClientConfigCP.length > 0) {
            setListClientConfigCP([]);
        } else {
            const clienConfigAprov = [...clientsConfigCP];
            setListClientConfigCP(clienConfigAprov);
        }
    }

    const resetSelectedClientConfigCP = () => {
        setListClientConfigCP([]);
    };



    return (
        <ClientesContext.Provider
            value={{
                modalAddClienteFirmante,
                modalEditClienteFirmante: {
                    ...modalEditClienteFirmante,
                    closeModal: closeModalEditClienteFirmante
                },
                openModalEditClienteFirmante: openModalEditClienteFirmante,
                modalInfoClienteParticipaciones: {
                    ...modalInfoClienteParticipaciones,
                    closeModal: closeModalInfoClienteParticipaciones
                },
                openModalInfoClienteParticipaciones,
                selectedInfoClienteId,
                selectedClienteFirmanteId,
                listClientConfigCP,
                toggleSelectAllRows,
                handleSelectClientConfigCP,
                resetSelectedClientConfigCP,
                modalRegisterMassive: {
                    ...modalRegisterMassive,
                    closeModal: closeModalRegisterMassive
                },
                openModalRegisterMassive,
                listClientConfigCPMassive,
                funcSelected
            }}
        >
            {children}
        </ClientesContext.Provider>
    )
}

export const useClientesContext = (): ClientesContextType => {
    const context = useContext(ClientesContext);

    if (!context) {
        throw new Error(
            'useClientesContext must be used within a ClientesProvider',
        );
    }
    return context;
}