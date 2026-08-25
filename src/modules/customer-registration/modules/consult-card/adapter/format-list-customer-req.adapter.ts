import { IRequirementsByCustomer, IRequirementsByCustomerResponse } from 'modules/customer-registration/interface/customer-requirements.interface'

export const formatLisrCustomerRequieremnt = (data:IRequirementsByCustomerResponse):IRequirementsByCustomer => {
  return {
    generalStatus: data.statusGeneral,
    percentage: data.porcentaje,
    list: data.lista.map(item => ({
      requirementCode: item.codigoRequisito,
      shortDescription: item.descripcionCorta,
      description: item.descripcion,
      order: item.orden,
      documentType: item.tipoDocumento,
      key: item.clave,
      personType: item.tipoPersona,
      customerCode: item.codigoCliente,
      companyCode: item.codigoEmpresa,
      attachmentPath: item.pathAdjunto,
      attachmentDate: item.fechaAdjunto,
      isEditable: item.esEditable,
      informationTypeDocument: item.informacionTipoDocumento,
      active: item.activo,
      optional: item.opcional ?? false,
    })),
    groupedList: []
  }
}
