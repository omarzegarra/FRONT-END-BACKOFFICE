import { IDocumentReniec } from "@global/interface/document-reniec.interface";
import { FormAdditionalDataSchema } from "../schema/form-aditonal-data.schema";
import { AddresDataSchema } from "../../address-data/schema/addres-data.schema";
import { IDocumentCE } from "@global/interface/document-ce.interface";
import { NationalityCE } from "@global/constants/enums";

export const formatReniecDataToAdditional = (data: IDocumentReniec): Partial<FormAdditionalDataSchema> => {
	return {
		birthDate: data.birthDate,
		gender: data.gender.charAt(0),
		maritalStatus: data.maritalStatus.charAt(0),
		nationality: 'PE',
		birthCountry: 'PE'
	};
};

export const formatCEDataToAdditional = (data: IDocumentCE): Partial<FormAdditionalDataSchema> => {
	const today = new Date();
	const residenceExpiracy = new Date(data.residence_expiracy.split('/').reverse().join('-'));
	const residenceCountry = residenceExpiracy >= today ? 'PE' : undefined;
	const birthDateParts = data.birth_date.split('/');
	const birthDate = `${birthDateParts[0]}-${birthDateParts[1]}-${birthDateParts[2]}`;
	return {
		birthDate,
		nationality: NationalityCE[data.nacionality],
		birthCountry: NationalityCE[data.nacionality],
	};
};

export const formatReniecDataToAddress = (data: IDocumentReniec): Partial<AddresDataSchema> => {
	return {
		direction: data.address,
		country: 'PE',
		department: data.sunatUbigeo.substring(0, 2),
		province: data.sunatUbigeo.substring(0, 4),
		district: data.sunatUbigeo,
	};
};