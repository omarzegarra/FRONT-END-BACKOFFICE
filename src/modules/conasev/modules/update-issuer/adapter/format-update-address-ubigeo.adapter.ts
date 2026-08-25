import { UpdateAddressUbigeoBody } from "../interfaces/request/address-ubigeo-request.interface";
import { UpdateAddressUbigeoSchema } from "../schemas/update-address-ubigeo";

export const formatUpdateAddressUbigeo = (data: UpdateAddressUbigeoSchema): UpdateAddressUbigeoBody => {
	return {
		codEmisor: data.issuerCode,
		direccion: data.address,
		ubigeo: data.ubigeo,
	};

};