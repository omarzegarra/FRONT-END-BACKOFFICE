import { IGetListFundAssemblyAgendaResponse, IGetPuntoAgendaData, IGetPuntoAgendaDataFormatted, IPuntoAgendaFormatted, IPuntoAgendaResponse, IRegisterAgendaItemFormBody, IUpdateAgendaItemFormBody } from "../interface/puntos-agenda";
import { AddPuntoAgendaFormSchema } from "../schema/add-punto-agenda.schema";
import { PuntosAgendaFilterSchema } from "../schema/puntos-agenda..schema";

export const formatSchemaToFilterBody = (data: PuntosAgendaFilterSchema) => {
  return {
    codFondo: data.fundCode,
    anio: data.year,
  };
};


export const formatListPuntosAgenda = (data: IPuntoAgendaResponse[]): IPuntoAgendaFormatted[] => {
  return data.map(v => (
    {
      id: v.id,
      description: v.desc,
      year: v.anio,
      quorumType: v.tipoQuorum,
      quorumTypeDesc: v.tipoQuorumDesc,
      derechoSep: v.derechoSep,
      closeConfig: v.closeConfig
    }
  ));
}

export const formatListFundAgendaAdapter = (data: IGetListFundAssemblyAgendaResponse[]) => {
  return data.map((item) => {
    return {
      label: item.codFondo + ' - ' + item.fondo.split('-')[0].trim(),
      value: item.codFondo,
      data: item
    }
  })
}

export const formatSchemaToAddPuntoAgendaBody = (data: AddPuntoAgendaFormSchema): IRegisterAgendaItemFormBody => {
  return {
    anio: data.year,
    descripcion: data.description,
    tipoQuorum: data.quorumType,
    codFondos: data.fundCodes,
    closedConfig: data.closeConfig ? 'S' : 'N',
    derechoSeparacion: data.derechoSep ? 'S' : 'N'
  }
}

export const formatSchemaToUpdatePuntoAgendaBody = (data: AddPuntoAgendaFormSchema, id: string): IUpdateAgendaItemFormBody => {
  return {
    idPuntoAgenda: id,
    anio: data.year,
    descripcion: data.description,
    tipoQuorum: data.quorumType,
    codFondos: data.fundCodes,
    closedConfig: data.closeConfig ? 'S' : 'N',
    derechoSeparacion: data.derechoSep ? 'S' : 'N'
  }
}

export const formatPuntoAgendaData = (data: IGetPuntoAgendaData): IGetPuntoAgendaDataFormatted => {
  return {
    year: data.anio,
    quorumType: data.tipoQuorum,
    description: data.descripcion,
    fundCodes: data.codFondos.map(v => String(v)),
    derechoSep: data.derechoSep,
    closedConfig: data.closedConfig
  }
}