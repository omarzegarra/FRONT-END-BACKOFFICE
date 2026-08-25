import { useEffect, useMemo } from "react";
import { useQueryParamsTransferStore } from "../store/useQueryParamsTransferStore";
import { useGetTransferenciasQuery } from "./useGetTransferenciasQuery";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import useMonedaStore from "../store/useMonedaStore";
import useTipoTranStore from "../store/useTipoTranStore";
import useFiltroNomCliStore from "../store/useNomCliStore";

export const useBolsaTransferencia = () => {
  const { resetSelectRow } = useRowSelect();
  const urlParams = useQueryParamsTransferStore((state) => state.urlParams);
  const baseBodyRequest = useQueryParamsTransferStore((state) => state.bodyRequest);
  const setUrlParams = useQueryParamsTransferStore(
    (state) => state.setUrlParams
  );

  const resetState = useQueryParamsTransferStore((state) => state.resetState);

  const { page, size } = urlParams;

  const moneda = useMonedaStore((state) => state.moneda);
  const tipoTran = useTipoTranStore((state) => state.tipoTran);
  const nomCli = useFiltroNomCliStore((state) => state.filtroCliente);

  const bodyRequest = useMemo(() => {
    return {
      ...baseBodyRequest,
      idMoneda: moneda === 0 ? null : moneda,
      tipoTran: tipoTran === 0 ? null : tipoTran,
      nomCli: nomCli
    };
  }, [baseBodyRequest, moneda, tipoTran,nomCli]);

  const { dataTableTransferencias, isFetchingTransferencias, totalElement, totalPages } = useGetTransferenciasQuery({
    bodyRequest,
    page,
    size,
  });

  useEffect(() => {
    return () => {
      resetState();
    };
  }, []);


  return {
    dataTableTransferencias,
    isFetchingTransferencias,
    totalElement,
    totalPages,
    size,
    page,
    setUrlParams,
    resetSelectRow
  };
};
