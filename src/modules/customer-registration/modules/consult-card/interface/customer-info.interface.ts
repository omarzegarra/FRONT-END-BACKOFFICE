export interface ICustomerInfo {
  documentType: string;
  documentNumber: string;
  customerCodeType: number;
  customerType: string;
  customerName: string;
  customerLastName: string;
  dateRegistered: string;
  email: string;
  statusCode: string;
  statusDescription: string;
  customerCtaType: string;
  existResult: boolean;
  activeForMonth: boolean;
  typeProduct: string;
  fullName: string;
  exception: IExceptionByCustomer;
}

export interface IExceptionByCustomer {
  exceptionDescription: string;
  realDescription?: string;
  nameFile: string;
  urlFile: string;
}
