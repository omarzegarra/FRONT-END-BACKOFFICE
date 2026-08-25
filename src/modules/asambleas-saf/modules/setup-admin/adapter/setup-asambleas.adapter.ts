import { createSelectAdapter } from "@global/adapters/create-select-adapter";
import { AsambleaFormReqSchema, FinalAsambleaReqSchema, SetupAsambleaReqSchema } from "../schema/setup-asamblea.schema";
import { IAsambleaBasicInfo, IAsambleaEstadoF, IAsambleaFiltersReq, IAsambleaLogResp, IAsambleaViewResp, IPaginationParams, IQuorumBaseResp } from "../interface/setup-asamblea.interface";
import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";
import { paginateSliceResult } from "../utils/setup-asambleas.utils";

export const formatListMiembrosCdvAdapter = createSelectAdapter("nombreCompleto", "codigo");

export const formatAsambFilterReqAdapter = (data: SetupAsambleaReqSchema): IAsambleaFiltersReq => {

    return {
        anio: data.anio,
        codFon: Number(data.fondo),
        fAsamblea: data.fechaAsamblea
    }
}

export const formatAsambLogRespAdapter = (response: BaseResponse<IAsambleaLogResp[]>, pagination: IPaginationParams): BaseResponsePaginated<IAsambleaLogResp> => {

    return {
        ...response,
        data: {
            content: paginateSliceResult(response.data, pagination.page, pagination.size),
            totalElements: response.data.length,
            totalPages: response.data.length < pagination.size
                ? 1
                : Math.ceil(response.data.length / pagination.size)
        }

    }
}

export const formatAsambBasicInfoReqAdapter = (asambleaDto: IAsambleaBasicInfo): IAsambleaBasicInfo => {

    return {
        ...asambleaDto,
        miembroCdv1: asambleaDto.miembroCdv1 == "" ? null : asambleaDto.miembroCdv1,
        miembroCdv2: asambleaDto.miembroCdv2 == "" ? null : asambleaDto.miembroCdv2
    }
}

export const formatAsambFormReqAdapter = (asambleaForm: AsambleaFormReqSchema): IAsambleaBasicInfo => {

    return {
        codFon: Number(asambleaForm.fondo),
        anio: asambleaForm.anio,
        fechaAvisoConv: asambleaForm.fechaAvisoConv,
        fecAsamb1: asambleaForm.fechaAsamblea1 + 'T' + asambleaForm.horaAsamblea1,
        fecAsamb2: !!asambleaForm.fechaAsamblea2
            ? asambleaForm.fechaAsamblea2 + 'T' + asambleaForm.horaAsamblea2
            : null,
        miembroCdv1: !!asambleaForm.miembroCdv1
            ? String(asambleaForm.miembroCdv1)
            : null,
        miembroCdv2: !!asambleaForm.miembroCdv2
            ? String(asambleaForm.miembroCdv2)
            : null

    }
}

export const formatToAsambBasicInfo = (asambleaView: IAsambleaViewResp): IAsambleaBasicInfo => {

    return {
        codFon: asambleaView.codFon,
        anio: asambleaView.anio,
        fechaAvisoConv: asambleaView.fechaAvisoC,
        fecAsamb1: asambleaView.fechaAsamblea1,
        fecAsamb2: asambleaView.fechaAsamblea2,
        miembroCdv1: asambleaView.codCdv1,
        miembroCdv2: asambleaView.codCdv2,
        estado: asambleaView.estDesc,
        nroConvFinal: asambleaView.convFinal !== null
            ? String(asambleaView.convFinal)
            : ""
    }
}

export const formatToAsambFinal = (asambleaView: IAsambleaViewResp, estadoFinal: FinalAsambleaReqSchema): IAsambleaEstadoF => {

    return {
        anio: asambleaView.anio,
        codFon: asambleaView.codFon,
        estado: 0,
        nroConvFinal: Number(estadoFinal.nroConvFinal)
    }
}

export const formatQuorumBaseToObject = (quorumBases: IQuorumBaseResp[]): Object => {

    let quorumBaseObj = new Object();

    quorumBases.forEach(q => {

        if (quorumBaseObj["quorumBase" + q.nroConv] !== undefined) {

            if (q.tipoQuorumId === '1') {
                quorumBaseObj["quorumBase" + q.nroConv].quorumSimple = {
                    baseLegal: q.baseLegal,
                    baseOperativa: q.baseOpe
                }
            }

            if (q.tipoQuorumId === '2') {
                quorumBaseObj["quorumBase" + q.nroConv].quorumCalificado = {
                    baseLegal: q.baseLegal,
                    baseOperativa: q.baseOpe
                }
            }
            
        } else {
            quorumBaseObj["quorumBase" + q.nroConv] = {}

            if (q.tipoQuorumId === '1') {
                quorumBaseObj["quorumBase" + q.nroConv].quorumSimple = {
                    baseLegal: q.baseLegal,
                    baseOperativa: q.baseOpe
                }
            }

            if (q.tipoQuorumId === '2') {
                quorumBaseObj["quorumBase" + q.nroConv].quorumCalificado = {
                    baseLegal: q.baseLegal,
                    baseOperativa: q.baseOpe
                }
            }
        }

    })

    return quorumBaseObj;
}