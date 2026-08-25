import { useConsultCard } from "modules/customer-registration/provider/ConsultCardProvider";
import { useGetListDocumentsRequirements } from "modules/customer-registration/hooks/customer-registration/useGetListDocumentsRequirements";
import { useDownloadCardSAF } from "modules/customer-registration/hooks/useDownloadCardSAF";
import { useDownloadDocument } from "modules/customer-registration/hooks/customer-registration/useDownloadDocument";
import { IListDocumentsRequirementsFormat } from "modules/customer-registration/interface/list-documents-requirements.interface";

export const useModalMutualFunds = () => {
  const { customer, requiredApprovedFiles } = useConsultCard();

  const { listDocumentsRequirements, isFetchingListDocumentsRequirements } =
    useGetListDocumentsRequirements({
      customerType: String(customer.customerType),
      customerCode: String(customer.accountCode),
      companyCode: customer.company,
      requireFilesApproved: requiredApprovedFiles,
      typeDocument : String(customer.documentType),
      numDocumento: String(customer.documentNumber)

    });

  const { onDowloadDocument } = useDownloadDocument();

  const downloadCard = async(document: IListDocumentsRequirementsFormat) => {
    await onDowloadDocument({
      download: true,
      body: {
        codigoEmpresa: customer.company,
        codigoCliente: String(customer.accountCode),
        codigoRequisito: document.requirementCode,
        archivo: document.description,
        tipoDocumento: document.documentType,
      }
    })
  }

  return {
    listDocumentsRequirements,
    isFetchingListDocumentsRequirements,
    downloadCard
  };
};
