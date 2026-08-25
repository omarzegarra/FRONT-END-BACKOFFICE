import { GetAddressListBody } from "../interfaces/request/address-ubigeo-request.interface";
import { AddressUbigeoDataResponse, AddressUbigeoDataFormat } from "../interfaces/response/address-ubigeo-response.interface";
import { FilterAddressUbigeoSchema } from "../schemas/update-address-ubigeo";

export const formatListAddressUbigeo = (data: AddressUbigeoDataResponse): AddressUbigeoDataFormat[] => {
	return data.data.content.map((item) => ({
		issuerCode: item.codEmisor,
		type: item.tipo,
		docNumber: item.nroDoc,
		address: item.direccion,
		postalCode: item.codPostal,
		ubigeo: item.ubigeo,
	}));
};

export const formatListAddressUbigeoRequest = (data: FilterAddressUbigeoSchema): GetAddressListBody => {
	return {
		codEmisor: data.issuerCode,
	};
};