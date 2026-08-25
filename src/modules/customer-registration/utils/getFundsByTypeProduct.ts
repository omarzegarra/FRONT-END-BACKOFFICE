import { CompanyType } from "@global/constants/enums";
import { IAccountDataFormat } from "../interface/response/juridical-data-response.interface";

export const getFundsByTypeProduct = (companyCode: string, typeProduct: string) => {
	if (companyCode !== CompanyType.SAF) {
		return { investmentFunds: "0", mutualFunds: "0" };
	}

	switch (typeProduct) {
		case "1":
			return { investmentFunds: "1", mutualFunds: "0" };
		case "2":
			return { investmentFunds: "0", mutualFunds: "1" };
		case "3":
			return { investmentFunds: "1", mutualFunds: "1" };
		default:
			return { investmentFunds: "0", mutualFunds: "0" };
	}
};


export const getTypeProductByFunds = (accountsData: IAccountDataFormat) => {
	const { investmentFunds, mutualFunds } = accountsData;

	if (investmentFunds === "1" && mutualFunds === "1") {
		return "3";
	} else if (investmentFunds === "1" && mutualFunds === "0") {
		return "1";
	} else if (investmentFunds === "0" && mutualFunds === "1") {
		return "2";
	} else {
		return "";
	}
}

