import { createSelectAdapter } from "@global/adapters/create-select-adapter";
import { IGetListParticipantsResponse } from "../modules/subscription/interfaces/subscription.interface";
import { IGetListInvestmentFundsResponse, IGetCatalogElementResponse } from "../modules/register-request/interfaces/register-request.interface";
import { IGetAccountBankOptionsResponse } from "../modules/depositos-solicitud/interfaces/depositos-solicitud.interface";

export const formatListParticipantsAdapter = (asset: IGetListParticipantsResponse[]) => {
    return asset.map((item) => {
        return {
            label: `${item.codigo} - ${item.nombre}`,
			value: item.codigo,
			data: item
        }
    })
};

export const formatListInvestmentFundsAdapter = (asset: IGetListInvestmentFundsResponse[]) => {
    return asset.map((item) => {
        return {
            label: item.nombre,
			value: item.codigo,
			data: item
        }
    })
};

export const formatCatalogListStatus = createSelectAdapter("nombre", "codigo");
export const formatCatalogElementResponse = (data : IGetCatalogElementResponse) => {
    return {
        label: data.nombre,
        value: data.codigo
    }
};

export const formatListCatalogAdapter = (asset: any[]) => {
    return asset.map((item) => {
        return {
            label: item.nombre,
            value: item.codigo,
            data: item
        }
    });
}

export const formatListBankAdapter = (asset: IGetAccountBankOptionsResponse[]) => {
    return asset.map((item) => {
        return {
            label: `${item.cuenta} - ${item.nombre}`,
            value: item.codigo,
            data: item
        }
    });
}