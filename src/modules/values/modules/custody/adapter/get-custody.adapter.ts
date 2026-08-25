import { ICustody, ICustodyLetter } from "modules/values/interfaces/response/custody-letter.interface";
import { formatBodyValuesAdapter } from "./format-body-values.adapter";

export const formatGetCustodyAdapter = (
  response: ICustody[]
): ICustodyLetter[] => {
  return response.map((item) => ({
    letterCode: item.codCarta,
    companyCode: item.codEmpresa,
    nameCompany: item.nomEmpresa,
    customerCode: item.codCliente,
    nameCustomer: item.nomCliente,
    reference: item.referencia,
    letterSignature: item.firmaCarta,
    letterState: item.estadoCarta,
    letterStateDescription: item.desEstadoCarta,
    userRegLetter: item.usuRegCarta,
    nameUserRegLetter: item.nomUsuRegCarta,
    dateRegLetter: item.fecRegCarta,
    hourRegLetter: item.horRegCarta,
    numberValues: item.numValores,
    values: formatBodyValuesAdapter(item.valores)
  }));
};
