// Servicios para aprobar y rechazar convenios

import { useState } from 'react';
import httpClient from '@global/providers/HttpProvider/http.service';
import { BaseResponse } from '@global/global.interface';
import { ConvenioItem, PatrimonioOption } from '../interfaces/convenios.interface';

// Utilidad para limpiar y mapear el body plano para aprobar/rechazar
function buildConvenioBodyForAction(convenio: ConvenioItem, action: 'aprobar' | 'rechazar', nomfideicomiso: string, codFide: string | number) {
    const raw = convenio.rawData || {};
    return {
        actv: "1",
        btnguardar: false,
        codActv: raw.codActv ?? "2147",
        codConv: convenio.id ?? 0,
        codConvReemp: raw.codConvReemp ?? 0,
        codDiaEmision: raw.codDiaEmision ?? "0",
        codEstado: raw.codEstado ?? "2146",
        codFide: codFide,
        codFrecuencia: raw.codFrecuencia ?? "0",
        codMoneda: raw.codMoneda ?? "01",
        codPer: raw.codPer ?? raw.objPreCli?.codPer ?? 0,
        codPeriodicidad: raw.codPeriodicidad ?? "1",
        codTipCalc: raw.codTipCalc ?? "2141",
        codTipComi: raw.codTipComi ?? "2140",
        digDiaEmision: raw.digDiaEmision ?? "2145",
        digFrecuencia: raw.digFrecuencia ?? "2144",
        digImpuesto: raw.digImpuesto ?? "2142",
        digMoneda: raw.digMoneda ?? "17",
        digPeriodicidad: raw.digPeriodicidad ?? "2143",
        estado: "1",
        fchEmision: raw.fchEmision ?? new Date().toISOString().split('T')[0],
        fileConvenio: null,
        filename: raw.filename ?? "",
        glosaAdic: raw.glosaAdic ?? "",
        importe: raw.importe ?? "0",
        newFide: false,
        nomfideicomiso: nomfideicomiso,
        nomfideicomitente: raw.nomfideicomitente ?? raw.objPreCli?.razon ?? "",
        obs: raw.obs ?? "",
        opcAprobar: action === 'aprobar',
        opcDetener: false,
        opcRechazar: action === 'rechazar',
        opcReemp: false,
        plazo: raw.plazo ?? "0",
        porc: raw.porc ?? "0.00",
        subTipFide: raw.subTipFide ?? "0",
        subTipoActivo: false,
        tipCalc: raw.tipCalc ?? "1",
        tipComi: raw.tipComi ?? "1",
        tipFide: action === 'aprobar' ? "00001" : (raw.tipFide ?? "0"),
        tipImpuesto: raw.tipImpuesto ?? "1",
        uplConvenio: false,
        usrMod: raw.usrMod ?? "IVELASQUEZ",
        usrReg: raw.usrReg ?? "IVELASQUEZ"
    };
}

export const aprobarConvenio = async (convenio: ConvenioItem, patrimonio: string, nomfideicomiso: string) => {
    // patrimonio es el value del select, pero necesitamos el codemp
    // Lo recibimos como string, pero en la UI se puede buscar el codemp del patrimonio seleccionado
    // Por compatibilidad, si es un número, lo usamos directo
    const codFide = patrimonio;
    const body = buildConvenioBodyForAction(convenio, 'aprobar', nomfideicomiso, codFide);
    return await httpClient<BaseResponse<any>>('facturacion-st/apicorfid/convenio/aprobar', {
        method: 'post',
        body: body
    });
};

export const rechazarConvenio = async (convenio: ConvenioItem, patrimonio: string, nomfideicomiso: string) => {
    const codFide = patrimonio;
    const body = buildConvenioBodyForAction(convenio, 'rechazar', nomfideicomiso, codFide);
    return await httpClient<BaseResponse<any>>('facturacion-st/apicorfid/convenio/rechazar', {
        method: 'post',
        body: body
    });
};
