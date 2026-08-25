import { ADDRESS_TYPES } from "../consts/mocks";

export const getStreetCodeByAddress = (address: string) => {
	const formatedAddress = address.toUpperCase();

	for (const [code, synonyms] of Object.entries(ADDRESS_TYPES)) {
		for (const alias of synonyms) {
			if (formatedAddress.includes(alias)) {
				return code;
			}
		}
	}

	return "";
}

