import { IDocConvocatoriaReq, IDocConvocatoriaResp, IGestionConvFilterReq, IGestionConvocatoriaResp } from "../interface/convocatoria.interface";
import { GestionConvReqSchema } from "../schema/convocatoria.schema";

export const formatConvConfigReqSchema = (data: GestionConvReqSchema, fase: string): IGestionConvFilterReq => {
    return {
        anio: String(data.anio),
        codFondo: data.fondo === "" ? null : data.fondo,
        fase: fase,
        fecAvisoConv: data.fAvisoConv
    }
}

export const formatAsambleaGestionReq = (data: IGestionConvocatoriaResp, docId: string, docName: string): IDocConvocatoriaReq => {
    return {
        anio: data.anio,
        codFon: data.codFon,
        nomAbrevFon: data.nomAbrevFon,
        docIdsReq: data.docsReq.map(Number)
            .sort((a, b) => a - b)
            .join(","),
        docId: docId,
        docName: docName
    }
}