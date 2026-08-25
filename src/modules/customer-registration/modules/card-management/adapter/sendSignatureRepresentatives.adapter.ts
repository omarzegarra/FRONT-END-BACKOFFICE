import { ICustomerDataConsultCard } from "../../consult-card/interface/customer-data.interface";
import { ISignatureRepresentativesInterface } from "../interface/ISignatureRepresentatives.interface";

export const formatSignatureRepresentativesAdapter = ({
  data,
  company,
  user,
  code,
}: {
  data: ICustomerDataConsultCard[];
  company: string;
  user: string;
  code: string;
}): ISignatureRepresentativesInterface[] => {
  return data.map((item) => ({
    codigoCliente: item?.accountCode?.toString() ?? "",
    codigoEmpresa: company,
    numeroDocumento: item?.documentNumber ?? "",
    tipoDocumento: item?.documentType.toString() ?? "",
    usuario: code,
    codClienteEmp: item?.customerCode?.toString() ?? "",
  }));
};