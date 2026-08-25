"use client";

import { createContext, useContext, useState } from "react";
import { ICustomerDataConsultCard } from "../modules/consult-card/interface/customer-data.interface";
import { useModal } from "@global/hooks/useModal";
import { IModals } from "@global/interface/modals.interface";
import { IGoogleFiles } from "../modules/compliance-management/interface/GoogleFiles";
import { StatusCustomer } from "../consts/enum";
import { useApproveComplianceForm } from "../modules/compliance-management/compliance-plaft/hooks/useApproveCompliance";

interface ConsultCardContextType {
  customer: ICustomerDataConsultCard | null;
  googleFiles: IGoogleFiles[];
  listCustomers: ICustomerDataConsultCard[];
  showRequeriments: boolean;
  setCustomer: (customer: ICustomerDataConsultCard) => void;
  setShowRequeriments: (show: boolean) => void;
  resetConsultCard: () => void;
  handleSelectCustomers: (customers: ICustomerDataConsultCard) => void;
  resetSelectedCustomers: () => void;
  isOpenModalParticipantSignature: boolean;
  onOpenModalParticipantSignature: () => void;
  onCloseModalParticipantSignature: () => void;
  isOpenModalOfficerSignature: boolean;
  onOpenModalOfficerSignature: () => void;
  onCloseModalOfficerSignature: () => void;
  modalEditOfficer: IModals;
  openModalEditOfficer: (customer: ICustomerDataConsultCard) => void;
  observationPage: boolean;
  openObservationPage: (customer: ICustomerDataConsultCard) => void;
  closeObservationPage: () => void;
  modalFileObservations: IModals;
  openModalObservationFiles: (customer: ICustomerDataConsultCard) => void;
  modalGoogleFiles: IModals;
  openModalGoogleFiles: (googleFiles: IGoogleFiles[]) => void;
  requiredApprovedFiles: boolean;
  setRequiredApprovedFiles: (value: boolean) => void;
  toggleSelectAllRows: (customer: ICustomerDataConsultCard[]) => void;
  isOpenModalApproveCompliance: boolean;
  onOpenModalApproveCompliance: () => void;
  onCloseModalApproveCompliance: () => void;
  isOpenModalFileApproved: boolean,
  onOpenModalFileApproved: ()=> void;
  onCloseModalFileApproved: () => void;
  modalSearchAssociatedAccountsByDoc: IModals;
  openModalSearchAccountsByDoc: () => void;
  closeModalSearchAccountsByDoc: () => void;
}

const ConsultCardContext = createContext<ConsultCardContextType | null>(null);

export const ConsultCardProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [customer, setCustomer] = useState<ICustomerDataConsultCard | null>(
    null
  );
  const [requiredApprovedFiles, setRequiredApprovedFiles] = useState<boolean>(false);
  const [googleFiles, setGoogleFiles] = useState<IGoogleFiles[] | null>(null);
  const [listCustomers, setListCustomers] = useState<
    ICustomerDataConsultCard[]
  >([]);
  const [showRequeriments, setShowRequeriments] = useState(false);

  const [observationPage, setObservationPage] = useState(false);

  // const {handleSubmit} = useApproveComplianceForm()

  const modalParticipantSignature = useModal();

  const modalOfficerSignature = useModal();
  
  const modalEditOfficer = useModal();

  const modalFileObservations = useModal();
  const modalGoogleFiles = useModal();

  const modalFileApprovedCompliance = useModal();

  const modalAprobacionCumplimiento = useModal();

  const modalSearchAssociatedAccountsByDoc = useModal();

  

  const openModalEditOfficer = (customer: ICustomerDataConsultCard) => {
    modalEditOfficer.openModal();
    setCustomer(customer);
  };

  const resetConsultCard = () => {
    setCustomer(null);
    setShowRequeriments(false);
  };

  const handleSelectCustomers = (customers: ICustomerDataConsultCard) => {
    const isFindCustomer = listCustomers.some(
      (cust) => JSON.stringify(cust) === JSON.stringify(customers)
    );
    setListCustomers((prev) =>
      isFindCustomer
        ? prev.filter((item) => item.accountCode !== customers.accountCode)
        : [...(prev || []), customers]
    );
  };


  const openObservationPage = (customer: ICustomerDataConsultCard) => {
    setCustomer(customer);
    setObservationPage(true);
  }

  const closeObservationPage = () => {
    setObservationPage(false);
    setCustomer(null);
  }

  const resetSelectedCustomers = () => {
    setListCustomers([]);
  };


  const toggleSelectAllRows = (customers: ICustomerDataConsultCard[]) => {
    if (listCustomers.length > 0) {
      setListCustomers([]);
    } else {
      const customersApproved = [...customers].filter(customer => customer.statusType === StatusCustomer.APROVE)
      setListCustomers(customersApproved);
    }
  }

  const openModalObservationFiles = (customer: ICustomerDataConsultCard) => {
    setCustomer(customer);
    modalFileObservations.openModal();
  }

  const openModalGoogleFiles = (googleFilesArg: IGoogleFiles[]) => {
    setGoogleFiles(googleFilesArg);
    console.log("ABRIENDO MODAL GOOGLE FILES", googleFiles);
    modalGoogleFiles.openModal();
  }

  // const handleConfirmApproveCompliance = () => {
  //   handleSubmit()
  // }

  const openModalSearchAccountsByDoc = () => {
        modalSearchAssociatedAccountsByDoc.openModal();
    }

    const closeModalSearchAccountsByDoc = () => {
        modalSearchAssociatedAccountsByDoc.closeModal();
    }

  return (
    <ConsultCardContext.Provider
      value={{
        handleSelectCustomers,
        listCustomers,
        customer,
        googleFiles,
        showRequeriments,
        setCustomer,
        setShowRequeriments,
        resetConsultCard,
        resetSelectedCustomers,
        isOpenModalParticipantSignature: modalParticipantSignature.open,
        onOpenModalParticipantSignature: modalParticipantSignature.openModal,
        onCloseModalParticipantSignature: modalParticipantSignature.closeModal,
        isOpenModalOfficerSignature: modalOfficerSignature.open,
        onOpenModalOfficerSignature: modalOfficerSignature.openModal,
        onCloseModalOfficerSignature: modalOfficerSignature.closeModal,
        isOpenModalApproveCompliance: modalAprobacionCumplimiento.open,
        onOpenModalApproveCompliance: modalAprobacionCumplimiento.openModal,
        onCloseModalApproveCompliance: modalAprobacionCumplimiento.closeModal,
        isOpenModalFileApproved: modalFileApprovedCompliance.open,
        onOpenModalFileApproved: modalFileApprovedCompliance.openModal,
        onCloseModalFileApproved: modalFileApprovedCompliance.closeModal,
        modalEditOfficer,
        openModalEditOfficer,
        observationPage,
        openObservationPage,
        closeObservationPage,
        modalFileObservations,
        openModalObservationFiles,
        modalGoogleFiles,
        openModalGoogleFiles,
        requiredApprovedFiles,
        setRequiredApprovedFiles,
        toggleSelectAllRows,
        modalSearchAssociatedAccountsByDoc,
        openModalSearchAccountsByDoc,
        closeModalSearchAccountsByDoc
        // handleConfirmApproveCompliance
      }}
    >
      {children}
    </ConsultCardContext.Provider>
  );
};

export const useConsultCard = (): ConsultCardContextType => {
  const context = useContext(ConsultCardContext);
  if (!context) {
    throw new Error("useConsultCard must be used within a ConsultCardProvider");
  }
  return context;
};
