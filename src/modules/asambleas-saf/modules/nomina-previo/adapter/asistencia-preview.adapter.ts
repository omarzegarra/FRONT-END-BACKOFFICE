import dayjs from "dayjs"
import { IAsistenciaPreviewFilterReq, IAsistenciaPreviewResp, IAsistenciaRegistranteSaveReq, IAsistenciaRepreSavReq, IConvocatoriaResponse } from "../interface/asistencia-prev.interface"
import { AsistenciaPreviewReqSchema } from "../schema/asistencia-preview.schema"

export const formatAsistenciaPrevReqSchema = (data: AsistenciaPreviewReqSchema, convData: IConvocatoriaResponse): IAsistenciaPreviewFilterReq => {
  return {
    codFon: convData.fundCode,
    closedDate: dayjs(data.fechaAsamblea).format('DD-MM-YYYY'),
    nroDoc: data.nroDocumento,
    convocatoriaId: convData.idConvocation,
    statusRegister: data.statusRegister
  }
}

export const formatListConvAsamblea = (data: IConvocatoriaResponse[]) => {
  return data.map((item) => {
    return {
      label: item.description,
      value: item.idConvocation,
      data: item
    }
  })
}

export const formatListAsistSaveReq = (data: IAsistenciaPreviewResp[], idConvocation: number): IAsistenciaRegistranteSaveReq[] => {
  return data.map((item) => {
    return {
      idConvocation: idConvocation,
      documentNumber: item.prevRegNroDoc,
      firstName: item.prevRegName,
      lastName: item.prevRegApellido,
      email: item.prevRegEmail,
      assemblyRole: item.rol,
      codsaf: item.codSaf,
      represented: formatListCodToRepreReq(item.representacion)
    }
  })
}

export const formatListCodToRepreReq = (codigosSaf: string[]) : IAsistenciaRepreSavReq[] => {
  return codigosSaf.map(codSaf => {
    return {
      codsaf: codSaf
    }
  });
}


/*export const formatToAsistenciaSaveReq = (data: IAsistenciaPreviewResp[], idConvAsamblea): IAsistenciaRepreSavReq[] => {
    return data.map(d -> {
    idConvocation: data,
    documentNumber: string,
    firstName: string,
    lastName: string,
    email: string,
    assemblyRole: string,
    codsaf: string,
    represented: IAsistenciaRepreSavReq[]
    });
}*/