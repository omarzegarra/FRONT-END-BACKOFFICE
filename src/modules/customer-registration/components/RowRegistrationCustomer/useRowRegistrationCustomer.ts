import { JURIDICAL_SECTION } from "@global/constants/enums";
import { useModal } from "@global/hooks/useModal";

import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { useCustomerCard } from "modules/customer-registration/hooks/useCustomerCard";
import { useDownloadCardSAF } from "modules/customer-registration/hooks/useDownloadCardSAF";
import { useGetGeneralDataJuridicalPerson } from "modules/customer-registration/hooks/useGetGeneralDataJuridicalPerson";
import { useGetNaturalPerson } from "modules/customer-registration/hooks/useGetNaturalPerson";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";
import { ICustomerDataConsultCard } from "modules/customer-registration/modules/consult-card/interface/customer-data.interface";
import { useGenerateLinkExtranet } from "modules/customer-registration/hooks/useGenerateLinkExtranet";
import { useConsultCardStore } from "modules/customer-registration/modules/consult-card/store/useConsultCardStore";

export const useRowRegistrationCustomer = () => {
  const modalEdit = useModal();

  const customerInfo = useModal();

  const requirements = useModal();

  const modalMutualFunds = useModal();

  const bodyRequest = useConsultCardStore((state) => state.bodyRequest);

  const {
    setCustomer,
    handleSelectCustomers,
    toggleSelectAllRows,
    listCustomers,
    onOpenModalParticipantSignature,
    onOpenModalOfficerSignature,
    setShowRequeriments,
    openModalEditOfficer,
    openObservationPage,
    openModalObservationFiles,
    setRequiredApprovedFiles
  } = useConsultCard();

  const { onGetNaturalPerson } = useGetNaturalPerson();
  const { onGetJuridicalPerson } = useGetGeneralDataJuridicalPerson();

  const setActionCardStore = useActionCardStore((state) => state.setActionCard);

  const handleOpenCustomerInfo = (customerData: ICustomerDataConsultCard) => {
    setCustomer(customerData);
    customerInfo.openModal();
  };

  const handleOpenRequirements = (customer: ICustomerDataConsultCard) => {
    setCustomer(customer);
    requirements.openModal();
  };

  const handleOpenParticipantSignature = (
    customer: ICustomerDataConsultCard
  ) => {
    setCustomer(customer);
    onOpenModalParticipantSignature();
  };

  const handleOpenOfficerSignature = (customer: ICustomerDataConsultCard) => {
    setCustomer(customer);
    onOpenModalOfficerSignature();
  };

  const handleOpenEditCavali = (customer: ICustomerDataConsultCard) => {
    setCustomer(customer);
    modalEdit.openModal();
  };

  const { showPDF, onShowPdf,onShowPdfApprove, fileUrl } = useCustomerCard();

  const handeOpenPdf = (customer: ICustomerDataConsultCard, requireFilesApproved? :boolean) => {
    onShowPdf({
      customer,
      approvedFiles: requireFilesApproved
    });
  };

  const handeOpenPdfApprove = (customer: ICustomerDataConsultCard, requireFilesApproved? :boolean) => {
    onShowPdfApprove({
      customer,
      approvedFiles: requireFilesApproved
    });
  };

  const {
    onDownloadCardSaf,
    linkPdf: investmentFilePDF,
    modalInvestmentFunds,
  } = useDownloadCardSAF();

  const handleDocuments = (customer: ICustomerDataConsultCard, requireFilesApproved?: boolean) => {
    setCustomer(customer);
    setRequiredApprovedFiles(requireFilesApproved ?? false);
    if (!customer.mutualFunds && customer.investementFunds) {
      handeOpenPdf(customer, requireFilesApproved);
    } else if (customer.mutualFunds) {
      modalMutualFunds.openModal();
    } else {
      handeOpenPdf(customer, requireFilesApproved);
    }
  };

  const handleDocumentsApprove = (customer: ICustomerDataConsultCard, requireFilesApproved?: boolean) => {
    setCustomer(customer);
    setRequiredApprovedFiles(requireFilesApproved ?? false);
    handeOpenPdfApprove(customer, requireFilesApproved);
  };

  const handleContinueFlow = (customer: ICustomerDataConsultCard) => {
    setActionCardStore("update");

    if (customer.customerType === 1) {
      onGetNaturalPerson(customer);

      return;
    }

    onGetJuridicalPerson({
      codCliente: customer.accountCode.toString(),
      codEmpresa: customer.company,
      faseRegistro: JURIDICAL_SECTION.ALL,
    });
  };

  const handleOpenPlaftRequirements = (customer: ICustomerDataConsultCard) => {
    setCustomer(customer);
    setShowRequeriments(true);
  };

  const { onGnerateLinkExtranet } = useGenerateLinkExtranet();

  return {
    modalEdit,
    customerInfo,
    requirements,
    setCustomer,
    handleOpenCustomerInfo,
    handeOpenPdf,
    handeOpenPdfApprove,
    fileUrl,
    showPDF,
    handleContinueFlow,
    handleSelectCustomers,
    listCustomers,
    handleDocuments,
    handleDocumentsApprove,
    modalMutualFunds,
    modalInvestmentFunds,
    investmentFilePDF,
    handleOpenRequirements,
    handleOpenParticipantSignature,
    handleOpenOfficerSignature,
    handleOpenPlaftRequirements,
    handleOpenEditCavali,
    openModalEditOfficer,
    onGnerateLinkExtranet,
    openObservationPage,
    openModalObservationFiles,
    toggleSelectAllRows,
    company: String(bodyRequest.codEmpresa),
  };
};
