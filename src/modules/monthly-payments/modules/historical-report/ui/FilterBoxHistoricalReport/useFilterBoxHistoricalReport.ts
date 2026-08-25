import { useForm } from "react-hook-form";
import dayjs from "dayjs";
import { useHistoricalReportStore } from "modules/monthly-payments/store/useHistoricalReportStore";
import { useVistasPanel } from "modules/monthly-payments/hooks/useVistasPanel";
import { VISTA_ESTADO } from "modules/monthly-payments/const";

interface Params {
  onDownload: () => void;
}

interface FilterForm {
  periodo: any; // Dayjs | null (del CustomDatePickerClearable)
}

// Monedas: el reporte filtra por SOL/USD. Se ofrecen como opciones fijas.
const MONEDA_OPTIONS = [
  { value: "", label: "TODOS" },
  { value: "SOL", label: "SOL" },
  { value: "USD", label: "USD" },
];

export const useFilterBoxHistoricalReport = ({ onDownload }: Params) => {
  const { control, reset, getValues } = useForm<FilterForm>({
    defaultValues: { periodo: null },
  });

  const filters = useHistoricalReportStore((s) => s.filters);
  const setFilters = useHistoricalReportStore((s) => s.setFilters);
  const applyFilters = useHistoricalReportStore((s) => s.applyFilters);
  const resetFilters = useHistoricalReportStore((s) => s.resetFilters);

  // estado = 1 -> vistas del reporte histórico
  const { fondoOptions, isFetchingVistas } = useVistasPanel(
    VISTA_ESTADO.HISTORICO
  );

  const handleSelect = (key: keyof typeof filters) => (value: string) => {
    setFilters({ [key]: value } as any);
  };

  // BUSCAR: vuelca la fecha de procesamiento (DD/AAAA) al store y aplica filtros.
  const handleSearch = () => {
    const fecha = getValues("periodo");
    setFilters({ periodo: fecha ? dayjs(fecha).format("MM/YYYY") : "" });
    applyFilters();
  };

  // LIMPIAR: vuelve todo a "TODOS", limpia la fecha y recarga sin filtros.
  const handleClean = () => {
    resetFilters();
    reset({ periodo: null });
  };

  return {
    control,
    filters,
    fondoOptions,
    monedaOptions: MONEDA_OPTIONS,
    isFetchingVistas,
    handleSelect,
    handleSearch,
    handleClean,
    handleDownload: onDownload,
  };
};
