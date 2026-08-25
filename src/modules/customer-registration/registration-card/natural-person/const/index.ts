
import { ExtraCardDataSchema } from "../modules/extra-card-data/schema/extraCardData.schema";
import { LinkageDataSchema } from "../modules/linkage-data/schema/linkage-data.schema";

export const COUNTRIES = [
	{ value: 'PE', label: 'Perú' },
	{ value: 'CL', label: 'Chile' },
	{ value: 'CO', label: 'Colombia' }
];

export const DEPARTMENTS = [
	{ value: 'LIMA', label: 'Lima' },
	{ value: 'AREQUIPA', label: 'Arequipa' },
	{ value: 'CUSCO', label: 'Cusco' }
];

export const PROVINCES = [
	{ value: 'LIMA', label: 'Lima' },
	{ value: 'CAÑETE', label: 'Cañete' },
	{ value: 'HUAROCHIRI', label: 'Huarochirí' }
];

export const DISTRICTS = [
	{ value: 'MIRAFLORES', label: 'Miraflores' },
	{ value: 'BARRANCO', label: 'Barranco' },
	{ value: 'SAN_ISIDRO', label: 'San Isidro' }
];

export const JOB_TYPE = [
	{ value: '1', label: 'Dependiente' },
	{ value: '2', label: 'Independiente' },
	{ value: '3', label: 'No Labora' }
];

export const INCOME_OPTIONS = [
	{ value: '<=60000', label: 'Menor o igual a S/60.000' },
	{ value: '60001-120000', label: 'S/60.001 hasta S/120.000' },
	{ value: '120001-200000', label: 'S/120.001 hasta S/200.000' },
	{ value: '200001-600000', label: 'S/200.001 hasta S/600.000' },
	{ value: '>600000', label: 'S/601.000 a más' }
];

export const FINANCIAL_ENTITIES = [
	{ value: '---', label: 'No tengo Cuenta Bancaria' },
	{ value: 'BCP', label: 'Banco de Credito del Perú' },
	{ value: 'Interbank', label: 'Banco Interbank' },
	{ value: 'Citibank', label: 'Citibank N.A. Lima' },
	{ value: 'BBVA', label: 'Banco Continental' },
	{ value: 'BN', label: 'Banco de la Nación' },
	{ value: 'Santander', label: 'Banco Santander' }
];

export const CURRENCIES = [
	{ value: 'PEN', label: 'Soles' },
	{ value: 'USD', label: 'Dólares' }
];

export const ACCOUNT_TYPES = [
	{ value: 'Cuenta de Ahorros', label: 'Cuenta de Ahorros' },
	{ value: 'Cuenta Corriente', label: 'Cuenta Corriente' }
];

export const BANK_ACCOUNT_COLUMNS = [
	{ field: 'financialEntity', headerName: 'Entidad', width: 200 },
	{ field: 'currency', headerName: 'Moneda', width: 120 },
	{ field: 'accountType', headerName: 'Tipo de cuenta', width: 150 },
	{ field: 'accountNumber', headerName: 'Número de cuenta', width: 180 },
	{ field: 'cci', headerName: 'CCI', width: 200 },
	{ field: 'actions', headerName: 'Acciones', width: 120 }
];

export const INITITAL_VALUES_ADDRESS = {
	country: '',
	department: '',
	direction: '',
	district: '',
	province: '',
};

export const INITITAL_VALUES_EMPLOYMENT = {
	employmentStatus: '',
	profession: '',
	occupation: '',
	workCenterName: '',
	economyActivity: '',
	jobTitle: '',
	yearsOfService: '',
	annualSalary: '',
	addressJob: ''
};

export const INITIAL_VALUES_LINKAGE: LinkageDataSchema = {
	hasPublicFunctions: '0',
	isInstitutionalInvestor: '0',
	isPEP: '0',
	typeLinkage: '',
	publicEntity: '',
	publicEntityPosition: '',
	hasProxy: "0",
	email: "",
	phone: "",
	arrayLinkageFamily: [],
	arrayLinkageJuridical: []
};

export const INITIAL_VALUES_ORIGIN_FUNDS = {
	originFunds: [],
	policyTerms: false,
	typeOperation: [],
	typeProfile: "",
	otherOption: "",
	registerOtherCompany: "0",
	typeSignature: "V",
	hasRUT: "0",
	exception: "0",
	typeException: "",
	otherException: "",
	successionFile: [],
	salePropertyFile: [],
	donationFile: [],
	fileException: null,
};

export const INITIAL_VALUES_PROXY_DATA_NATURAL = {
	address: "",
	birthCountry: "",
	birthDate: "",
	countryPower: "",
	department: "",
	district: "",
	documentNumber: "",
	documentType: "",
	email: "",
	firmType: "",
	firstName: "",
	maritalStatus: "",
	profession: "",
	maternalSurname: "",
	nationality: "",
	paternalSurname: "",
	phone: "",
	powerDate: "",
	registrationNumber: "",
	province: "",
	genre: "",
};


export const INITIAL_VALUES_EXTRA_DATA_COMPANY:ExtraCardDataSchema = {
	company: [],
	typeProduct: "",
	hasCorilLinkageSAF: "0",
	typeCorilLinkageSAF: "",
	question1: "",
	question2: "",
	question3: "",
	question4: "",
	question5: "",
	typeProfile: "",
	typeOperation: [],
	promoter: "",
	officer: "",
	hasCorilLinkageSAB: "0",
	typeCorilLinkageSAB: "",
	officerST: "",
	hasCorilLinkageST: "0",
	typeCorilLinkageST: "",
	typeSignature: "V",
	exception: "0",
	typeException: "",
	otherException: "",
	fileExceptionSAB: null,
	fileExceptionSAF: null,
	fileExceptionST: null,

};
