import {
  IFilesObservationsCustomer,
  IFilesObservationsCustomerResponse,
} from "../interface/response/files-observations-customer.interface";

export const formatFilesObservationCustomerAdapter = (
  data: IFilesObservationsCustomerResponse[]
): IFilesObservationsCustomer[] => {
  return data.map(item => ({
    idFile: String(item.idFileObs),
    filename: item.filename,
    creationDate: item.fechaCreacion,
  }));
};
