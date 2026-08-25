import dayjs from 'dayjs';
import { useModal } from '@global/hooks/useModal';
import { useDonwloadOrderReportMutation } from '../../../hooks/useDonwloadOrderReportMutation';
import { useOrderViewerParams } from '../../../store/useOrderViewerParams';

export const INSTRUMENT_TYPE_OPTIONS = [
  { value: '', label: 'Ver todos' },
  { value: 'AC', label: 'Acciones' },
  { value: 'COUPA', label: 'Cuotas de participación' },
];

export const OPERATION_TYPE_OPTIONS = [
  { value: '', label: 'Todos' },
  { value: 'compras', label: 'Compras' },
  { value: 'ventas', label: 'Ventas' },
];

export const BROKER_OPTIONS = [
  { value: '', label: 'Todos' },
  { value: 'L', label: 'Nacional' },
  { value: 'V', label: 'Extranjero' },
];

export const useInstrumentTypeFilter = () => {
  const modalHistoryMethods = useModal();
  const urlParams = useOrderViewerParams((state) => state.urlParams);
  const setUrlParams = useOrderViewerParams((state) => state.setUrlParams);
  const { onDownloadOrderReport, isDownloadingOrderReport } = useDonwloadOrderReportMutation();

  const handleDaylyReport = async () => {
    const today = dayjs().format('DD/MM/YYYY');

    await onDownloadOrderReport({
      fechaInicio: today,
      fechaFin: today,
      tipoOperacion: urlParams.tipo === 'compras' ? 'C' : urlParams.tipo === 'ventas' ? 'V' : '',
      tipoInstrumento: urlParams.tipoAccion,
      broker: urlParams.broker,
    });
  };

  return {
    urlParams,
    setUrlParams,
    modalHistoryMethods,
    handleDaylyReport,
    isDownloadingOrderReport,
  };
};
