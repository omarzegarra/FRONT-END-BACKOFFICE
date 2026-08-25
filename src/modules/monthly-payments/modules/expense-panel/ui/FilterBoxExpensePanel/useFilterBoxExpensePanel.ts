import { useForm } from "react-hook-form";
import dayjs from "dayjs";
import { useExpensePanelStore } from "modules/monthly-payments/store/useExpensePanelStore";
import { useVistasPanel } from "modules/monthly-payments/hooks/useVistasPanel";
import { VISTA_ESTADO } from "modules/monthly-payments/const";

interface FilterForm {
  fechaRegistro: any; // Dayjs | null (del CustomDatePickerClearable)
}

interface Params {
  onSearch: () => void;
  onRefresh: () => void;
  onDownload: () => void;
}

export const useFilterBoxExpensePanel = ({
  onSearch,
  onRefresh,
  onDownload,
}: Params) => {
  const { control, reset, getValues } = useForm<FilterForm>({
    defaultValues: { fechaRegistro: null },
  });

  const filters = useExpensePanelStore((s) => s.filters);
  const setFilters = useExpensePanelStore((s) => s.setFilters);
  const resetFilters = useExpensePanelStore((s) => s.resetFilters);

  const { fondoOptions, trxOptions, bancoOptions, isFetchingVistas, refetchVistas } =
    useVistasPanel(VISTA_ESTADO.PANEL);

  // Sincroniza un combo standalone hacia el store.
  const handleSelect = (key: keyof typeof filters) => (value: string) => {
    setFilters({ [key]: value } as any);
  };

  // BUSCAR: vuelca la fecha del form al store y dispara la consulta.
  const handleSearch = () => {
    const fecha = getValues("fechaRegistro");
    setFilters({ fechaRegistro: fecha ? dayjs(fecha).format("YYYY-MM-DD") : "" });
    onSearch();
  };

  // LIMPIAR: resetea filtros (todos a "TODOS") y la fecha, sin reconsumir.
  const handleClean = () => {
    resetFilters();
    reset({ fechaRegistro: null });
  };

  // REFRESCAR: re-trae todo y resetea filtros visuales también.
  const handleRefresh = () => {
    reset({ fechaRegistro: null });
    refetchVistas(); // recarga los combos
    onRefresh();
  };

  return {
    control,
    filters,
    fondoOptions,
    trxOptions,
    bancoOptions,
    isFetchingVistas,
    handleSelect,
    handleSearch,
    handleClean,
    handleRefresh,
    handleDownload: onDownload,
  };
};
