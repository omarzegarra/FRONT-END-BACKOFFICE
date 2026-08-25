import { FiltersBoxProps } from "modules/values/interfaces/filter-box-interface";

interface IParams {
  codEmpresa?: number;
  codCliente?: number;
  fechaInicio?: string;
  fechaFin?: string;
  codObligado?: number;
  isin?: string;
  numCarta?: string;
  numValor?: string;
  tipoInstrumento?: string;
}

export const formatAdapterBodyCustody = (
  data: FiltersBoxProps
): IParams => {

  return {
    codEmpresa: data.company === "" ? null : +data.company,
    codCliente: +data.customer || null,
    fechaInicio: data.dateStart ? data.dateStart.replace(/-/g, "") : null,
    fechaFin: data.dateEnd ? data.dateEnd.replace(/-/g, "") : null,
    codObligado: +data.required || null,
    isin: data.isin || null,
    numCarta: data.letterNumber || null,
    numValor: data.valueNumber || null,
    tipoInstrumento: data.typeInstrument || null,
  };
};
