import { IRegisterJuridicalPersonalDataBody } from "modules/customer-registration/interface/register-juridical-person-data.interface";
import { formatDateDDMMYYYYString } from "@global/utils/formatDate";
import { getFundsByTypeProduct } from "modules/customer-registration/utils/getFundsByTypeProduct";
import { IFullJuridicalData } from ".";

export const formatGeneralDataAdapter = (data: IFullJuridicalData):
	IRegisterJuridicalPersonalDataBody => {

	const { investmentFunds, mutualFunds } = getFundsByTypeProduct(data.company, data.typeProduct);

	return {
		codigoCliente: data.clientCode,
		codigoEmpresa: data.company,
		codigoUsuario: +data.userCode,
		usuario: data.userName,
		emailCorporativo: data.corporateEmail,
		fechaConstitucion: formatDateDDMMYYYYString(data.constitutionDate),
		paisConstitucion: data.constitutionCountry,
		paisInscripcion: data.inscriptionCountry,
		nombreComercial: data.commercialName || "",
		nroDoc: data.documentNumber,
		nroPartidaRegistral: data.inscriptionNumber,
		razonSocial: data.socialReason,
		tipoCliente: data.customerType,
		tipoCuenta: data.accountType,
		tipoPjOtros: data.otherAccountType || "",
		tipoDoc: data.documentType,
		envioFicha: data.corilLinkage?.policyTerms ? "1" : "0",
		fondoInversiones: investmentFunds,
		fondoMutuos: mutualFunds,
		tipoVinculacion: data.corilLinkage?.vinculationCoril || "0",
		vinculacion: data.corilLinkage?.hasVinculationCoril ? "1" : "0",
		politicaProteccionDatos: data.corilLinkage?.policyProtection || false,
		tratamientoDatos: data.corilLinkage?.addons || false,
		funcionario: data.corilLinkage?.officer || "17",

		numTin: data.tinNumber || "",
		indicadorTin: data.tinIndicator || "",
		descMotivoTin: data.tinDescription || "",

		ubigeo: data.district,
		direccion: data.address,
		telefono: data.phoneNumber,
		fideicomisario: data.typeClientST === "1" ? "1" : "0", 
		fideicomitente: data.typeClientST === "2" ? "1" : "0", 
	};
};