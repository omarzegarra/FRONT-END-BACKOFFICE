import { FiltersBoxTransProps } from "../interfaces/filter-box-trans.interface";

interface ITransParams {
  codcli?: number;
  fechaInicio?: string;
  fechaFinal?: string;
  idTransaccion?: number;
}

export const formatAdapterBodyTrans = (
  data: FiltersBoxTransProps
): ITransParams => {

  return {
    codcli: +data.codigoCliente || null,
    fechaInicio: data.dateStart ? data.dateStart : null,
    fechaFinal: data.dateEnd ? data.dateEnd : null,
    idTransaccion: +data.idTransaccion || null,
  };
};
