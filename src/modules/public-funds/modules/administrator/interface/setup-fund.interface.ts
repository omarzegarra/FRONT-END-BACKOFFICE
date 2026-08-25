import dayjs from "dayjs";

export interface IPaginationParams {
    page?: number,
    size?: number
}

export interface IGeneralConfigResp {
    id?: number,
    codFon: number,
    moneda: string,
    teaIni: number,
    teaOpe: number,
    plazo: number,
    utilidad: string,
    fechaIniPreoperativa: string,
    fechaFinPreoperativa: string,
    horaFinPreoperativa: string,
    cuotasMinimas: number,
    fechaFinOperativa: string,
    habilitaEnSimulador: string,
    habilitaEnSuscripcion: string,
    fundName?: string,
    regCode?: string
}

export interface IF86ConfigResp {
    name: string,
    code: number,
    regimen: string
}

export interface ICommissionResp {
    id?: number,
    codFon: number,
    factorTipoCambioBvl: number,
    valorFijoTipoCambioBvl: number,
    factorComsionSab: number,
    valorFijoComsionSab: number,
    factorEmisionPoliza: number,
    valorFijoEmisionPoliza: number,
    factorArancelConasev: number,
    valorFijoArancelConasev: number,
    factorComsionBvl: number,
    valorFijoComsionBvl: number,
    factorComisionCavali: number,
    valorFijoComisionCavali: number,
    factorFondoLiquidacion: number,
    valorFijoFondoLiquidacion: number,
    factorFondoGarantia: number,
    valorFijoFondoGarantia: number,
    factorIgvComisiones: number,
    valorFijoIgvComisiones: number,
    fundName?: string,
    regCode?: string
}

export interface ICronogConfigFundResp {
    codFon: string,
    nroFecCrng: number,
    fecPagoFinal: string
}

export interface IAgentColocByFundResp {
    fundCode: number,
    agentColIds: number[]
}

export interface IColocAgentsResp {
    name: string,
    id: number,
    docNumber: string
}

export interface IOtherConfigView {
    id: number,
    codFon: number,
    factorTipoCambioBvl: number,
    valorFijoTipoCambioBvl: number,
    factorComsionSab: number,
    valorFijoComsionSab: number,
    factorEmisionPoliza: number
}

export interface IOtherConfigResp {
    TOTAL_ROWS: number,
    codFondo: string,
    nomFondo: string,
    intranet: string
    diaPago: string
    plazoPermanencia: string
}

export interface IAgentsOtherConfigResp {
    agentColIds: number[],
    fundCode: number
}

