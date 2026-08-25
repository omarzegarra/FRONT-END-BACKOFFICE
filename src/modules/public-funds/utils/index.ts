import { INGRESO_CONSULTA_ROUTES, PLACEMENT_TYPE } from "../const";
import { IPlacementType, Perfil, Perfiles } from "../interfaces/public-funds.interface";
import { STATES_CLIENT_DECISION, STATES_DOCUMENT_FUNDEXPIRATION, STATES_DOCUMENT_INDV } from "../modules/clients-fund-expiration/const";
import { getListSubscriptionsPropio, getListSubscriptionsTercero } from "../modules/subscription/services/subscription.service";
import { getListFundDispPropio, getListFundLegalConsultaPropio, getListFundTesoreriaPropio, getListFundDispTercero, getListFundTesoreriaTercero, getListFundLegalConsultaTercero } from "../services/public-funds.service";


export const getRouteFromPerfil = (perfil: Perfil) => {
    switch (perfil) {
        case Perfiles.FUNCIONARIO: return INGRESO_CONSULTA_ROUTES.listado;
        case Perfiles.TESORERIA: return INGRESO_CONSULTA_ROUTES.tesoreria;
        case Perfiles.LEGAL: return INGRESO_CONSULTA_ROUTES.legal;
        case Perfiles.CONSULTA: return INGRESO_CONSULTA_ROUTES.consulta;
    }
}

export function isBefore4PM() {
    const now = new Date();
    const fourPM = new Date();
    fourPM.setHours(16, 0, 0, 0);
    return now < fourPM;
}

export function isDecemberHoliday() {
    const now = new Date();
    return (now.getDate() === 24 || now.getDate() === 31) && now.getMonth() === 11
}

export function isTimeBeforeTo(hourDeadlineTime: number) {
    const now = new Date();
    const fourPM = new Date();
    fourPM.setHours(hourDeadlineTime, 0, 0, 0);
    return now < fourPM;
}

export const getServiceListFundFromPerfilPropio = (perfil: Perfil) => {
    switch (perfil) {
        case Perfiles.FUNCIONARIO: return getListFundDispPropio;
        case Perfiles.TESORERIA: return getListFundTesoreriaPropio;
        case Perfiles.LEGAL: return getListFundLegalConsultaPropio;
        case Perfiles.CONSULTA: return getListFundLegalConsultaPropio;
    }
}

export const getServiceListFundFromPerfilTercero = (perfil: Perfil) => {
    switch (perfil) {
        case Perfiles.FUNCIONARIO: return getListFundDispTercero;
        case Perfiles.TESORERIA: return getListFundTesoreriaTercero;
        case Perfiles.LEGAL: return getListFundLegalConsultaTercero;
        case Perfiles.CONSULTA: return getListFundLegalConsultaTercero;
    }
}

export const getServiceListInvesments = (placementType: IPlacementType) => {
    switch(placementType) {
        case PLACEMENT_TYPE.propio: return getListSubscriptionsPropio;
        case PLACEMENT_TYPE.tercero: return getListSubscriptionsTercero;
    }
}

export const getStatusTextById = (statusId: string): string => {
        return Object.values(STATES_CLIENT_DECISION).find(status => status.ID === statusId).TEXT
}

export const getDocumentStatusTextById = (statusId: string): string => {
        return Object.values(STATES_DOCUMENT_FUNDEXPIRATION).find(status => status.ID === statusId)?.TEXT
}

export const getDocumentIndvStatusTextById = (statusId: string): string => {
        return Object.values(STATES_DOCUMENT_INDV).find(status => status.ID === statusId)?.TEXT
}

export const getDocumentIndvStatusIdByText = (statusId: string): string => {
        return Object.values(STATES_DOCUMENT_INDV).find(status => status.TEXT === statusId)?.ID
}