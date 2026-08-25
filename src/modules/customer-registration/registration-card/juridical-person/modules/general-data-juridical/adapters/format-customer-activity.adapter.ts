import { IRegisterJuridicalActivityDataBody } from "modules/customer-registration/interface/register-juridical-activity-data.interface";
import { formatDateDDMMYYYYString } from "@global/utils/formatDate";
import { IFullJuridicalData } from ".";

export const formatCustomerActivityAdapter = (data: IFullJuridicalData): IRegisterJuridicalActivityDataBody => {
	return {
		ciuu: data.economicActivity,
		codigoCliente: data.clientCode,
		condicionContribuyente: data.taxpayerCondition,
		esInversionista: data.isInstitutionalInvestor,
		fechaInicioActividades: formatDateDDMMYYYYString(data.startActivityDate),
		estadoContribuyente: data.taxpayerState,
		paisDesActividades: data.developmentCountry,
		objetoSocial: data.socialReason,
		situacionTributaria: data.taxSituation,
		codigoEmpresa: data.company,
		sujetoUif: data.isRequiredUIF !== "" ? data.isRequiredUIF : "0",
		oficialCumplimiento: data.complianceOfficer !== "" ? data.complianceOfficer : "0",
		usuario: data.userName,
	};
};
