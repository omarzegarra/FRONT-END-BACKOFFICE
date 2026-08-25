import dayjs from "dayjs";
import { IConvocatoriaResponse } from "../../nomina-previo/interface/asistencia-prev.interface";
import { IAsambleaRegFiltersReq, IRegistrantEmailAsambleaFullReq, IRegistrantEmailAsambleaReq, IRegistrantesAsamResp } from "../interface/asistentes.interface";
import { AsistentesReqSchema } from "../schema/asistentes.schema";
import { createSelectAdapter } from "@global/adapters/create-select-adapter";

export const formatRegistranteReqSchema = (schema: AsistentesReqSchema, convSelected: IConvocatoriaResponse): IAsambleaRegFiltersReq => {
    return {
        idConvocation: Number(schema.asambleaConvId),
        fCierre: dayjs(schema.fechaAsamblea).format('DD-MM-YYYY'),
        codFon: convSelected.fundCode,
        idRegistrant: schema.registranteId 
    }
}

export const formatToRegistrantSendEmail = (data: IRegistrantesAsamResp[]): IRegistrantEmailAsambleaReq[] => {
    return data.map(item => {
        return {
            nombres: item.firstName,
            apellidos: item.lastName,
            email: item.email,
            urlWebinar: item.zoomUrl,
            registrantId: item.registrantId
        }
    })
}

export const formatToRegistrantFullSendEmail = (data: IRegistrantesAsamResp[], convocationId: number): IRegistrantEmailAsambleaFullReq => {
    return {
        convocationId: convocationId,
        registrantsReq: formatToRegistrantSendEmail(data)
    }
}

export const formatAsistantListOptionAdapter = createSelectAdapter("description", "idRegistrant");

export const customRound = (num: number, decimals: number) => {
  const factor = 10 ** decimals;
  return Math.round(num * factor) / factor;
}