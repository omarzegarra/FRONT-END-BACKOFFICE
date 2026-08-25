import { FieldMappingReniec } from "modules/customer-registration/hooks/customer-registration/useGetDataByDocument";

export const FIELDS_MAPPING_RENIEC: FieldMappingReniec = {
	firstName: 'givenNames',
	maternalSurname: 'lastNameMother',
	paternalSurname: 'lastNameFather',
};