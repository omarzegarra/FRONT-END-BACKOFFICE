export interface IProductAssetManagement {
	code: string;
	name: string;
	service: boolean;
	accountingAccount: string;
	transactionCode: string;
	productType: string | null;
	productLocation: string | null;
}

export interface ICurrencyAssetManagement {
	id: number;
	iso: string;
	currencyDescription: string;
}

export interface ICompaniesList {
	companyCode: number,
	companyName: string
	entryDate: string
	status: number
	library: string
}

export interface IGenerateCode {
	companyCode: number,
	companyName: string
	registrationDate: string
	library: string
	code: string
	subCode: string
}