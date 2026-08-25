"use client";

import { createContext, useContext, useState } from "react";
import { IClienteCambioFuncionario } from "../interfaces/cambio-funcionario.interface";

type ModalStep = "select" | "otp" | "success";

interface CambioFuncionarioContextType {
  selectedClients: IClienteCambioFuncionario[];
  isModalOpen: boolean;
  modalStep: ModalStep;
  solicitarData: { correo: string; cantidadClientes: string } | null;
  toggleSelectClient: (client: IClienteCambioFuncionario) => void;
  toggleSelectAll: (clients: IClienteCambioFuncionario[]) => void;
  resetSelectedClients: () => void;
  openModal: () => void;
  closeModal: () => void;
  setModalStep: (step: ModalStep) => void;
  setSolicitarData: (data: { correo: string; cantidadClientes: string }) => void;
}

const CambioFuncionarioContext = createContext<CambioFuncionarioContextType | null>(null);

export const CambioFuncionarioProvider = ({ children }: { children: React.ReactNode }) => {
  const [selectedClients, setSelectedClients] = useState<IClienteCambioFuncionario[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalStep, setModalStep] = useState<ModalStep>("select");
  const [solicitarData, setSolicitarData] = useState<{ correo: string; cantidadClientes: string } | null>(null);

  const toggleSelectClient = (client: IClienteCambioFuncionario) => {
    setSelectedClients((prev) => {
      const exists = prev.some((c) => c.codigoCorporativo === client.codigoCorporativo);
      return exists
        ? prev.filter((c) => c.codigoCorporativo !== client.codigoCorporativo)
        : [...prev, client];
    });
  };

  const toggleSelectAll = (clients: IClienteCambioFuncionario[]) => {
    if (selectedClients.length > 0) {
      setSelectedClients([]);
    } else {
      setSelectedClients([...clients]);
    }
  };

  const resetSelectedClients = () => setSelectedClients([]);

  const openModal = () => {
    setModalStep("select");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalStep("select");
    setSolicitarData(null);
  };

  return (
    <CambioFuncionarioContext.Provider
      value={{
        selectedClients,
        isModalOpen,
        modalStep,
        solicitarData,
        toggleSelectClient,
        toggleSelectAll,
        resetSelectedClients,
        openModal,
        closeModal,
        setModalStep,
        setSolicitarData,
      }}
    >
      {children}
    </CambioFuncionarioContext.Provider>
  );
};

export const useCambioFuncionario = (): CambioFuncionarioContextType => {
  const context = useContext(CambioFuncionarioContext);
  if (!context) {
    throw new Error("useCambioFuncionario must be used within CambioFuncionarioProvider");
  }
  return context;
};
