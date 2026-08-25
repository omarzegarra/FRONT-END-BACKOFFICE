import { AssetManagementSchemaType } from "../schemas/new-register.schema";

interface Product {
	productCode: string;
	productName: string;
	accountingAccount: string;
	transactionCode: string;
	productLocation: string;
	productType: string;
}

interface Owner {
	code: string;
	participationPercentage: string;
	accountingAccount: string;
	isLegalEntity: string;
}

interface Props extends AssetManagementSchemaType {
	userCode: string;
	product: Product;
	owner: Owner;
}

export const formatPatrimonyAssetAdapter = (data: any) => {
  return {
    patrimonyCode: data.assetCode,
    patrimonySubCode: data.subCode,
    productCode: String(data.assetCode).split(" - ")[0].trim(),
    productTransactionCode: data.transactionCode,
    currencyIso: data.currencyType,
    valuationAmount: Number(data.commercialValue),
    valuationDate: data.fechaIngreso,
    entryDate: data.fechaIngreso,
    countryCode: data.countryCode,
    userCode: data.userCode,
    companyCode: data.companyCode,
    address: data.address,
    detalle: data.assetDetail,
    descripcion: data.assetDescription,
    ubigeo: data.ownerUbigeo,
    placa: data.assetPlaca,
    depreciationValue: data.assetDepreciationValue,
    revaluationValue: data.assetRevaluationValue,
    exchangeRate: data.exchangeRate,
    verifyTasacion: data.verifyTasacion,
    
    owners: [
      ...(data.ownerDocument ? [{
        ownerCode: String(data.ownerDocument).trim(),
        ownershipPercentage: Number(data.percentageOwnership),
      }] : []),
      
      ...(data.owners || []).map((o: any) => ({
        ownerCode: String(o.ownerCode).trim(),
        ownershipPercentage: Number(o.percentage),
      })),
    ].filter(o => o.ownerCode && o.ownerCode !== 'undefined'),

    registryRecordFile: data.registryRecordFile,
    appraisalFile: data.appraisalFile,
    accountingCertFile: data.accountingCertFile,
    literalCopyFile: data.literalCopyFile,
    polizaSeguroFile: data.polizaSeguroFile
  };
};