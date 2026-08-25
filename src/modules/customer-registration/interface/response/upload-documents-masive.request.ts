export interface UploadDocumentsMasiveBody {
  companyCode: string;
    clientCode: string;
    documentNumber: string;
    documentType: string;
  requirementKey: string;
    data: FormData;
}
