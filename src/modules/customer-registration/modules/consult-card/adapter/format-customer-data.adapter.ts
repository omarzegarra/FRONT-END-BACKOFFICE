import { ICustomerDataConsultCard } from "../interface/customer-data.interface";
import { CustomerCard } from "../interface/customers-data-response.interface";

export const formatCustomerData = (
  data: CustomerCard[],
  companyCode: string,
  module: string
): ICustomerDataConsultCard[] => {
  const getTypeProduct = (item: CustomerCard): string => {
    if (item.fondoInversion && item.fondoMutuo) {
      return "Ambos";
    } else if (item.fondoInversion) {
      return "Fondos de Inversión";
    } else if (item.fondoMutuo) {
      return "Fondos Mutuos";
    }
    return "";
  };
  return data.map((item) => {
    return {
      accountCode: item.codigoClienteCorp,
      clientName: item.clienteNombres,
      documentType: item.tipoDocumento,
      documentTypeDescription: item.tipoDocumentoDesc,
      documentNumber: item.numeroDocumento,
      cavaliCode: item.codigoCavali,
      customerType: item.tipoCliente,
      descriptionCustomerType: item.descripcionTipoCliente,
      customerCode: item.codigoCliente,
      statusType: item.tipoEstado,
      descriptionStatus: item.descripcionEstado,
      param1: item.param1,
      employeeName: item.nombreFuncionario,
      eapr: item.eapr,
      erec: item.erec,
      edev: item.edev,
      esus: item.esus,
      valExists: item.valExsite,
      date: item.fecha,
      time: item.hora,
      nbur01: item.nbur01,
      flagTerminated: item.flagTerminado,
      flagSendCard: item.flagEnvioFicha,
      mutualFunds: item.fondoMutuo,
      investementFunds: item.fondoInversion,
      descriptionAccount:
        item.tipoCliente === 1
          ? item.descripcionTipoCuentaPN
          : item.tipoCliente === 2
          ? item.descripcionTipoCuentaPJ
          : item.descripcionTipoCuentaPAT,
      typeProduct: getTypeProduct(item),
      hasRut: item.tieneRUT,
      company: companyCode,
      extraWebRoute: item.extraWebRuta,
      extraWebTitle: item.extraWebTitulo,
      hasUser: item.tieneUsuario,
      isPlaftActive: item.isReportePlaft,
      extraUser: item.usuarioExtra ? item.usuarioExtra : "",
      hasException: item.tieneExcepcion,
      idChat: String(item.idChat),
      module: module,
      tieneFirmaCliente:  item.tieneFirmaCliente,
      tieneFirmaRepresentante: item.tieneFirmaRepresentante,
      tieneFichaAprobada: item.tieneFichaAprobada
    };
  });
};
