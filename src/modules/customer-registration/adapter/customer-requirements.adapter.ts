import {
  IRequirementsCustomer,
  IRequirementsCustomerResponse,
} from "../interface/customer-requirements.interface";

export const formatCustomerRequirements = (
  data: IRequirementsCustomerResponse[]
): IRequirementsCustomer[] => {
  return data.map((item) => ({
    requirementCode: item.codigoRequisito,
    description: item.descripcion,
    order: item.orden,
    path: item.ruta,
    registrationDate: item.fechaRegistro,
  }));
};
