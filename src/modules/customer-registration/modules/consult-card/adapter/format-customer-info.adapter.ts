import { IExceptionCustomerResponse } from "modules/customer-registration/components/ModalRequirements/interface/exception-customer.interface";
import { ICustomerInfoResponse } from "../interface/customer-info-response.interface";
import { ICustomerInfo } from "../interface/customer-info.interface";

const formatDate = (date: string): string => {
  const dateParts = date.split("-");
  const year = dateParts[0];
  const month = dateParts[1];
  const day = dateParts[2];
  return `${day}/${month}/${year}`;
};

export const formatCustomerInfo = (
  customerInfo: ICustomerInfoResponse,
  exception: IExceptionCustomerResponse | null
): ICustomerInfo => {
  const getTypeProduct = () => {
    if (
      customerInfo?.fondoInversion === "1" &&
      customerInfo?.fondoMutuos === "1"
    ) {
      return "Ambos";
    } else if (customerInfo?.fondoInversion === "1") {
      return "Fondo de Inversión";
    } else if (customerInfo?.fondoMutuos === "1") {
      return "Fondo Mutuos";
    } else {
      return "";
    }
  };
  return {
    documentType: customerInfo.tipoDocumento,
    documentNumber: customerInfo.numeroDocumento,
    customerCodeType: customerInfo.codTipoCliente,
    customerType: customerInfo.tipoCliente,
    customerName: customerInfo.nombres,
    customerLastName: customerInfo.apellidos,
    dateRegistered: formatDate(customerInfo.fechaRegistro),
    email: customerInfo.correo,
    statusCode: customerInfo.codEstado,
    statusDescription: customerInfo.descEstado,
    customerCtaType: (() => {
      switch (customerInfo.codTipoCliente) {
        case 1: return customerInfo.tipoPersonaNatual ?? "";
        case 2: return customerInfo.tipoPersonaJuridica ?? "";
        case 3: return customerInfo.tipoPatrimonio ?? "";
        default: return customerInfo.tipoCtaCliente;
      }
    })(),
    existResult: customerInfo.existeResultado,
    activeForMonth: customerInfo.activoParaMes,
    typeProduct: getTypeProduct(),
    fullName: customerInfo.nombreCompletoCliente,
    exception: {
      exceptionDescription: exception?.descripcionExcepcion || "",
      realDescription: exception?.descripcionReal || undefined,
      nameFile: exception?.excepcionFile || "",
      urlFile: exception?.urlFileExcepcion || "",
    }
  };
};
