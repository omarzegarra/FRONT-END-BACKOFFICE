import { IRegisterJuridicalContactDataBody } from "modules/customer-registration/interface/register-juridical-contact-data.interface";
import { IFullJuridicalData } from ".";


export const formatJuridicalContactDataAdapter = (data: IFullJuridicalData): IRegisterJuridicalContactDataBody => {
	return {
		apellidoMat: data.maternalSurname,
		apellidoPat: data.paternalSurname,
		codigoCliente: data.clientCode,
		codigoEmpresa: data.company,
		nombres: data.names,
		email: data.email,
		telefono: data.phoneNumberPersonal,
		cargo: "",
		usuario: data.userName,
	}
};
