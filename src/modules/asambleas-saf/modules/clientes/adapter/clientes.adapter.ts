import { formatDateDDMMYYYYString } from "@global/utils/formatDate";
import { IGetFuncionariosGenerales, IGetListClientFormatted, IGetListClientResponse, IGetListOfficialsResponse, IGetListParticipantResponse, IGetParticipacionesClienteFormatted, IGetParticipacionesClienteResponse, IGetSignatoryDataFormatted, IGetSignatoryDataResponse, IRegisterClienteFirmanteBody, IRegisterClienteMasivoBody } from "../interface/clients.interface"
import { ClientesFilterSchema } from "../schema/clientes.schema";
import { AddFirmanteSchema } from "../schema/firmante.schema";
import { createSelectAdapter } from "@global/adapters/create-select-adapter";
import { RepMasivoSchema } from "../schema/rep-masivo.schema";

export const formatListFundAgendaAdapter = (data: IGetListParticipantResponse[]) => {
  return data.map((item) => {
    return {
      label: item.codCliente + ' - ' + item.nombre,
      value: item.codCliente,
      data: item
    }
  })
}

export const formatSchemaToFilterBody = (data: ClientesFilterSchema) => {
  return {
    codFunc: data.officialCode,
    fechaCierre: formatDateDDMMYYYYString(data.closingDate),
    cpHab: data.cpEnabled,
    codCli: data.clientCode
  };
};

export const formatListOfficials = (data: IGetListOfficialsResponse[]) => {
  return data.map((item) => {
    return {
      label: item.codFunc + ' - ' + item.nombreCompleto,
      value: item.codFunc,
      data: item
    }
  })
}

export const formatListFuncGenerales = (data: IGetFuncionariosGenerales[]) => {
  return data.map((item) => {
    return {
      label: item.fullName + ' ' + item.lastName,
      value: String(item.id),
      data: item
    }
  })
}

export const formatListClientesCartaPoder = (list: IGetListClientResponse[]): IGetListClientFormatted[] => {
  return list.map(data => ({
    clientCode: data.codCliente,
    clientName: data.nombreCliente,
    cpGenerationEnabled: data.generacionCpHabilitada,
    subjectCpType: data.tipoSujetoCp,
    subjectCpTypeDesc: data.tipoSujetoCpDesc,
    subjectCpName: data.nombreSujetoCp,
    subjectCpDoc: data.nroDocSujetoCp,
    subjectCpPhone: data.telefonoSujetoCp,
    subjectCpEmail: data.emailSujetoCp,
    signatureTypeCp: data.tipoFirmaCp,
    signatureTypeDescCp: data.tipoFirmaDescCp,
    emailsAmount: data.cantEmails,
    signatoryEmail: splitEmail(data.emailFirmante)
  }));
};

const splitEmail = (emailsString: string): string[] => {
  let separatorSimbols = [';', '/', ':'];

  for (const s of separatorSimbols) {
    if (emailsString.includes(s)) {
      return emailsString.split(s).map(e => e.trim())
    }
  }

  return [emailsString.trim()];
}



export const formatSchemaToAddClienteFirmanteBody = (data: AddFirmanteSchema): IRegisterClienteFirmanteBody => {
  return {
    codCliente: data.clientCode,
    generacionCpHabilitada: data.cpEnabled,
    tipoSujetoCp: data.subjectCpType,
    nombresSujetoCp: data.signatoryName,
    apellidosSujetoCp: data.signatoryLastName,
    nroDocSujetoCp: data.signatoryDocNumber,
    telefonoSujetoCp: data.signatoryPhoneNumber,
    emailSujetoCp: data.signatoryEmail,
    tipoFirmaCp: data.signatureType,
    idFuncGeneral: data.funcGeneral
  }
}

export const formatConfigClienteToRequestMasivo = (listClientConfig: IGetListClientFormatted[], formValue: RepMasivoSchema): IRegisterClienteMasivoBody => {
  return {
    tipoSujetoCp: formValue.subjectCpType,
    nombresSujetoCp: formValue.signatoryName,
    apellidosSujetoCp: formValue.signatoryLastName,
    nroDocSujetoCp: formValue.signatoryDocNumber,
    telefonoSujetoCp: formValue.signatoryPhoneNumber,
    emailSujetoCp: formValue.signatoryEmail,
    tipoFirmaCp: formValue.signatureType,
    idFuncGeneral: formValue.funcGeneral,
    listCodClients: listClientConfig.map(c => c.clientCode)
  }
}


export const formatCatalogElement = createSelectAdapter("descripcion", "id");

export const formatSignatoryData = (data: IGetSignatoryDataResponse): IGetSignatoryDataFormatted => {
  return {
    officialCode: data.funcionario,
    clientCode: data.codCliente,
    cpGenerationEnabled: data.generacionCpHabilitada,
    subjectCpType: data.tipoSujetoCp,
    subjectCpName: data.nombresSujetoCp,
    subjectCpLastName: data.apellidosSujetoCp,
    subjectCpDoc: data.nroDocSujetoCp,
    subjectCpPhone: data.telefonoSujetoCp,
    subjectCpEmail: data.emailSujetoCp,
    signatureTypeCp: data.tipoFirmaCp,
    funcGenId: data.funcGenId
  };
}

export const formatParticipacionesClienteData = (data: IGetParticipacionesClienteResponse): IGetParticipacionesClienteFormatted => {
  return {
    fundCode: data.codFondo,
    fundName: data.nombreFondo.split("-")[0].trim(),
    quotasAmount: data.cantidadCuotas,
    quotaValue: data.valorCuota
  }
}