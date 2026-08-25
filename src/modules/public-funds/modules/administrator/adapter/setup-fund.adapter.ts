import { createSelectAdapter } from "@global/adapters/create-select-adapter";
import { CURRENCIES } from "../const/SetupFundConst"
import { IAgentColocByFundResp, IColocAgentsResp, ICommissionResp, ICronogConfigFundResp, IGeneralConfigResp } from "../interface/setup-fund.interface"
import { CommissionConfigReqSchema, GeneralConfigReqSchema } from "../schema/administrator.schema"

export const formatAgentColocByFund = (data: IAgentColocByFundResp[]): any => {
    let objAllAgentByFund = {};

    data.map(d => { objAllAgentByFund[d.fundCode] = { ...d } })

    return objAllAgentByFund
}

export const formatAgentColocsAll = (data: IColocAgentsResp[]): any => {
    let objAllAgentByFund = {};

    data.map(d => { objAllAgentByFund[d.id] = { ...d } })

    return objAllAgentByFund
}

export const formatCronoConfigByFund = (data: ICronogConfigFundResp[]): any => {
    let objAllCronoConfigByFund = {};

    data.map(d => { objAllCronoConfigByFund[d.codFon] = { ...d } })

    return objAllCronoConfigByFund
}

export const formatGenConfigSchemaToRequest = (data: GeneralConfigReqSchema, currency: string, payFreq: string): IGeneralConfigResp => {

    return {
        codFon: Number(data.invFundCode),
        moneda: currency,
        teaIni: Number(data.teaPreOpe.replace(',', '.')),
        teaOpe: Number(data.teaOpe.replace(',', '.')),
        plazo: Number(data.periodStay),
        utilidad: payFreq,
        fechaIniPreoperativa: data.iniPreopeDate,
        fechaFinPreoperativa: data.iniOpeDate,
        horaFinPreoperativa: new Date(data.iniOpeDate).toISOString(),
        cuotasMinimas: Number(data.minQuotes),
        fechaFinOperativa: new Date(data.limitSimDate).toISOString(),
        habilitaEnSimulador: 'S',
        habilitaEnSuscripcion: 'N'
        //fundName: data.invFundName
    }
}

export const formatCommConfigSchemaToRequest = (data: CommissionConfigReqSchema): ICommissionResp => {

    return {
        codFon: Number(data.invFundCode),
        factorTipoCambioBvl: Number(data.factorTcBVL),
        valorFijoTipoCambioBvl: Number(data.valorTcBVL),
        factorComsionSab: Number(data.factorCommSAB),
        valorFijoComsionSab: Number(data.valorCommSAB),
        factorEmisionPoliza: Number(data.factorEmiPoliza),
        valorFijoEmisionPoliza: Number(data.valorEmiPoliza),
        factorArancelConasev: Number(data.factorConasev),
        valorFijoArancelConasev: Number(data.valorConasev),
        factorComsionBvl: Number(data.factorCommBvl),
        valorFijoComsionBvl: Number(data.valorCommBvl),
        factorComisionCavali: Number(data.factorCavali),
        valorFijoComisionCavali: Number(data.valorCavali),
        factorFondoLiquidacion: Number(data.factorFondoLiq),
        valorFijoFondoLiquidacion: Number(data.valorFondoLiq),
        factorFondoGarantia: Number(data.factorFondoGarnt),
        valorFijoFondoGarantia: Number(data.valorFondoGarnt),
        factorIgvComisiones: Number(data.factorIgvComm),
        valorFijoIgvComisiones: Number(data.valorIgvComm)
    }
}

export const formatListInvesmentFundsAdapter = createSelectAdapter("name", "id");

export const formatListOptionsAgtCol = (data: any): any => {
    let objAllAgtColOptions = [];

    Object.values(data).map(d => {
        objAllAgtColOptions.push({
            label: d["name"],
            value: String(d["id"])
        }); 
    })

    return objAllAgtColOptions
}
