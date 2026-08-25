import { GeneralConfigReqSchema } from "modules/public-funds/modules/administrator/schema/administrator.schema"
import { GenCartaPoderReqSchema } from "../schema/generador-cp.schema"
import { ICartaPoderKeyDto, IGenCartaPoderResp, IGenCPoderFiltersReq } from "../interface/generador-cp.interface"
import dayjs from "dayjs"

export const formatGenCartaPoderReqSchema = (data: GenCartaPoderReqSchema): IGenCPoderFiltersReq => {
    return {
        anio: data.anio,
        codFuncionario: data.funcionario === "" ? null : Number(data.funcionario),
        fechaCierre: dayjs(data.fechaCierre).format('DD-MM-YYYY'),
        codParticipe: data.cliente === "" ? null : Number(data.cliente),
        codFondo: data.fondo === "" ? null : Number(data.fondo),
        estado: data.estado === "" ? null : data.estado
    }
}

export const getCartaPoderKeys = (data: IGenCartaPoderResp): ICartaPoderKeyDto => {
    return {
        anioAsamblea: String(data.anioAsamblea),
        codFondo: data.codFondo,
        codParticipe: data.codParticipe
    }
}