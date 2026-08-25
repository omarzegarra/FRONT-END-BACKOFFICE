
import { ICustomerDataConsultCard } from "../../consult-card/interface/customer-data.interface";
import { IApproveCardInterface } from "../interface/approveCard.interface";

export const formatApproveCardAdapter = ({
  data,
  company,
  user,
  auth,
}: {
  data: ICustomerDataConsultCard[];
  company: string;
  user: string;
  auth: string;
}): IApproveCardInterface[] => {
  return data.map((item) => ({
    accion: "A",
    codCliente: item?.accountCode?.toString() ?? "",
    codEmpresa: company,
    nombre: item?.clientName ?? "",
    usuario: user,
    auth: auth,
  }));
};
