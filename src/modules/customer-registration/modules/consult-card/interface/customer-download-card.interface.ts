export interface ICustomerDownloadCard {
  customerCode: string;
  company: string;
  documentNumber: string;
  documentType: string;
}

export interface ICustomerDownloadCardSAF extends ICustomerDownloadCard {
  documentTypeCard: string;
}
