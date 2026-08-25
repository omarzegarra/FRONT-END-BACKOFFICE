import { IConciliationConfigReq, IFechaPrevValidaRes, IFechaPrevValidFormatted } from "../interface/conciliation-config.interface"
import { ConcilConfigReqSchema } from "../schema/conciliation-config.schema"

export const formatToConcilConfigRequest = (data: ConcilConfigReqSchema, user: string): IConciliationConfigReq => {
    return {
        usuario: user,
        fechaConciliacion: data.conciliationDate,
        fechaInfoIntermediario: data.cavaliDataDate
    }
}

export const formatToPrevValidDate = (data: IFechaPrevValidaRes): IFechaPrevValidFormatted => {
    return {
        conciliationDate: data.fechaConciliacion,
        prevValidDate: data.diaPrevHabil
    }
}