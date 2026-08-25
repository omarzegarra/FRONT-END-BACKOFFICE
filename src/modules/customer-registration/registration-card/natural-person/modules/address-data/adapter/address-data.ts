import { IHomeAddressBody } from "modules/customer-registration/interface/register-home-address.interface";
import { PersonalDataSchema } from "../../holder-data/schema/personal-data.schema";
import { ActionCard } from "modules/customer-registration/enum";

interface IAddressDataAdapter {
  customer: PersonalDataSchema;
  customerCode: string;
  actionCard: "register" | "update"
  company: string;
  userName: string;
}

export const formatAddressDataAdapter = ({
  customer,
  customerCode,
  company,
  actionCard,
  userName
}: IAddressDataAdapter): IHomeAddressBody => {
  return {
    registro: actionCard === "register" ? ActionCard.REGISTER : ActionCard.UPDATE,
    codigoEmpresa: company,
    pais: customer.country,
    departamento: customer.department,
    provincia: customer.province,
    distrito: customer.district,
    direccion: customer.direction,
    nroDoc: customer.docNumber,
    tipDoc: customer.docType,
    codCliente: customerCode,
    usuario: userName
  };
};
