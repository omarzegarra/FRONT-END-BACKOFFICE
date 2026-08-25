import { NaturalInvestorProfileSchema } from "../../investor-profile/schema/natural-investor-profile.schema";
import { FormAdditionalDataSchema } from "../schema/form-aditonal-data.schema";
import { PersonalDataSchema } from "../schema/personal-data.schema";

export const INITIAL_VALUES_PERSONAL_DATA: PersonalDataSchema = {
  docType: "",
  docNumber: "",
  firstName: "",
  paternalSurname: "",
  maternalSurname: "",
  rucNumber: "",
	country: '',
	department: '',
	direction: '',
	district: '',
	province: '',
};

export const INITIAL_VALUES_ADITIONAL_DATA: FormAdditionalDataSchema = {
  gender: '',
  nationality: "",
  secondNationality: "",
  birthCountry: "",
  birthDate: "",
  maritalStatus: "",
  beneficiary: "",
  birthDateSpouse: "",
  nationalitySpouse: "",
  docTypeSpouse: "",
  docNumberSpouse: "",
  firstNameSpouse: "",
  paternalSurnameSpouse: "",
  maternalSurnameSpouse: "",
  genderSpouse: "",
  arrayBeneficiary: [],
  tinDescription: "",
  tinNumber: "",
  tinIndicator: "",
  isPEP: '0',
  typeLinkage: '',
  arrayLinkageFamily: [],
  arrayLinkageJuridical: [],
};

export const INITIAL_NATURAL_INVESTOR_PROFILE:NaturalInvestorProfileSchema = {
  question1: "",
  question2: "",
  question3: "",
  question4: "",
  question5: "",
}