import { INGRESO_CONSULTA_ROUTES } from "../const";
import { Perfil, Perfiles } from "../interfaces/mutual-funds.interface";
import { getFMListSubscriptions } from "../modules/subscription/services/subscription.service";


export const getServiceListInvesments = () => {
    return getFMListSubscriptions;
}

export const getRouteFromPerfil = (perfil: Perfil) => {
    switch (perfil) {
        case Perfiles.FUNCIONARIO: return INGRESO_CONSULTA_ROUTES.listado;
        case Perfiles.TESORERIA: return INGRESO_CONSULTA_ROUTES.tesoreria;
        case Perfiles.LEGAL: return INGRESO_CONSULTA_ROUTES.legal;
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

/** Símbolo de moneda para mostrar montos (S/ soles, $ dólares); fallback vacío */
export function getCurrencySymbol(codMoneda?: string, descMoneda?: string) {
    const desc = (descMoneda || "").toUpperCase();
    if (codMoneda === "1" || desc.includes("SOL")) return "S/";
    if (codMoneda === "2" || desc.includes("DOLAR") || desc.includes("DÓLAR")) return "$";
    return "";
}

/** Última extensión de un nombre de archivo, sin punto y en minúsculas (p.ej. "png", "pdf") */
export function getFileExtension(fileName: string) {
    const idx = fileName.lastIndexOf(".");
    return idx >= 0 ? fileName.slice(idx + 1).toLowerCase() : "";
}
