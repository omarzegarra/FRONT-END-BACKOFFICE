import { createSelectAdapter } from "@global/adapters/create-select-adapter";
import { IGetFMListInvestmentFundsResponse, IGetFMListParticipantsResponse, IFMParticipantItem } from "../interfaces/mutual-funds.interface";
import { IGetAccountBankOptionsResponse } from "../modules/depositos-solicitud/interfaces/depositos-solicitud.interface";
import { IGetCatalogElementResponse } from "../modules/register-request/interfaces/register-request.interface";

export const formatListParticipantsAdapter = (asset: IGetFMListParticipantsResponse[]) => {
    return asset.map((item) => {
        return {
            label: `${item.codigo} - ${item.nombre}`,
            value: item.codigo,
            data: item
        }
    })
};

export const formatParticipantsFromNewEndpointAdapter = (participants: IFMParticipantItem[]) => {
    return participants.map((item) => ({
        label: item.fullName,
        value: item.code,
        data: item
    }));
};

export const formatFMListInvestmentFundsAdapter = (asset: IGetFMListInvestmentFundsResponse[]) => {
    return asset.map((item) => {
        return {
            label: item.nombre,
            value: item.codigo,
            data: item
        }
    })
};

export const formatCatalogElementResponse = (data : IGetCatalogElementResponse) => {
    return {
        label: data.nombre,
        value: data.codigo
    }
};

export const formatCatalogListStatus = createSelectAdapter("nombre", "codigo");

export const formatListBankAdapter = (asset: IGetAccountBankOptionsResponse[]) => {
    return asset.map((item) => {
        return {
            label: `${item.cuenta} - ${item.nombre}`,
            value: item.codigo,
            data: item
        }
    });
}