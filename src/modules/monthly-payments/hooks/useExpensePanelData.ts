import { useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { getSaldoPanelGastoService } from "../service/monthly-payments.service";
import { formatExpensePanelAdapter } from "../adapter/format-expense-panel.adapter";
import { useExpensePanelStore } from "../store/useExpensePanelStore";
import { ISaldoPanelGastoParams } from "../interface/monthly-payments.interface";

export const useExpensePanelData = () => {
  const setLoader = useLoaderStore((state) => state.setLoader);

  const filters = useExpensePanelStore((state) => state.filters);
  const setRows = useExpensePanelStore((state) => state.setRows);
  const resetFilters = useExpensePanelStore((state) => state.resetFilters);

  const { mutateAsync: fetchPanel, isPending } = useMutation({
    mutationKey: ["consulta-panel-gasto"],
    mutationFn: async (params: ISaldoPanelGastoParams) => {
      setLoader(true);
      const response = await getSaldoPanelGastoService(params);
      return formatExpensePanelAdapter(response.data?.pageList ?? []);
    },
    onSuccess: (rows) => {
      setRows(rows);
    },
    onError: () => {
      toast.error("No se pudo cargar el panel de gastos.");
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  // Carga TODO (sin paginación => isFullQuery en el backend).
  const loadAll = () => fetchPanel({});

  // BUSCAR: consulta con los filtros seleccionados (sin paginación, trae todo el match).
  const search = () => {
    const params: ISaldoPanelGastoParams = {};
    if (filters.fechaRegistro) params.fechaRegistro = filters.fechaRegistro;
    if (filters.codFondo) params.codFondo = Number(filters.codFondo);
    if (filters.bancoCargo) params.bancoCargo = filters.bancoCargo;
    if (filters.codTrx) params.codTrx = Number(filters.codTrx);
    if (filters.observaciones) params.observaciones = filters.observaciones;
    return fetchPanel(params);
  };

  // REFRESCAR: re-trae todo y resetea los filtros a "TODOS".
  const refresh = () => {
    resetFilters();
    return loadAll();
  };

  // Carga inicial: combos + tabla con la totalidad de registros.
  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    loadAll,
    search,
    refresh,
    isLoading: isPending,
  };
};
