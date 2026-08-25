import { FieldMappingReniec } from "modules/customer-registration/hooks/customer-registration/useGetDataByDocument";

export const FIELDS_BENEFICIARY_JURIDICAL: FieldMappingReniec = {
  firstName: 'givenNames',
  maternalSurname: 'lastNameMother',
  paternalSurname: 'lastNameFather',
  residenceCountry: 'country',
  country: 'country',
  direction: 'address',
  department: 'department',
  province: 'province',
  district: 'district',
};