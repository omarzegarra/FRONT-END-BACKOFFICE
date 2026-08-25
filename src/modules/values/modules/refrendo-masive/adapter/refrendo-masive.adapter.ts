import { createSelectAdapter } from "@global/adapters/create-select-adapter";
import { IBodyGetOrdersRefrendo, IOrderRefrendo, IOrderRefrendoFormat } from "../interfaces/refrendo-masive.interface";
import { RefrendoMasiveSchema } from "../schema/refrendo-masive.schema";

export const formatFiltersToSearch = (data: RefrendoMasiveSchema): Omit<IBodyGetOrdersRefrendo, "codUserLog" | "params"> => {
	const [yearD, monthD, dayD] = data.dateFrom?.split("-");
	const [yearH, monthH, dayH] = data.dateTo?.split("-");

	return {
		codigoCliente: data.client === "" ? "0" : data.client,
		codigoEmpresa: "21",

		idTipo: data.filterBy,
		firma: data.showOnlyUnsigned ? "1" : "0",

		diaD: dayD ?? "",
		mesD: monthD ?? "",
		anioD: yearD ?? "",

		diaH: dayH ?? "",
		mesH: monthH ?? "",
		anioH: yearH ?? ""
	};
};

export function formatOrderRefrendoToFormat(data: IOrderRefrendo[]): IOrderRefrendoFormat[] {
	return data.map((item) => ({
		orderTypeId: item.idTipo,
		issueDate: item.fecEmi,
		orderNumber: item.nroOrden,
		orderType: item.tipoOrden,
		security: item.titulo,
		securityQuantity: item.tituloCant,
		certificateStatus: item.sitCert,
		officer: item.funcionario,
		signatureType: item.tipoFirma,
		user: item.usuario,
		status: item.estado,
		clientName: item.nomCli,
		clientCode: item.codCli,
		tradeStatus: item.estadoTrade,
		documentStatus: item.estDoc,
		orderCurrency: item.monedaOrd,
		policyNumber: item.nroPol,
		totalRecords: item.totalRegistros,
		hasEndorsement: item.tieneRefrendo,
		endorsementUri: item.uriRefrendo,
		maxValue: item.mvalorMax,
		clientNameRep: item.nomCliRep,
		hasClientRep: item.tieneCliRep,
		proxyFlag: item.flagApoderado
	}));
}

export const formatCatalogMancomunadaAdapter = createSelectAdapter("nomCliRep", "codCliRep");