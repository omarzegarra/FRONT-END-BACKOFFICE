import { BrokerSelector } from './components/BrokerSelector/BrokerSelector';
import { InstrumentTypeFilter } from './components/InstrumentTypeFilter/InstrumentTypeFilter';
import { TableOrderViewer } from './components/TableOrderViewer/TableOrderViewer';
import { VisorResumenCards } from './components/VisorResumenCards/VisorResumenCards';
import { useGetOrderViewerList } from '../hooks/useGetOrderViewerList';
import { useOrderViewerSocket } from '../hooks/useOrderViewerSocket';

export const OrderViewer = () => {
  const {
    lastUpdated,
    executedQuantityTotal,
    metadata,
    isLoadingOrderViewer,
    orderViewerList,
    setUrlParams,
    totalElementsOrderViewer,
    totalPagesOrderViewer,
    showAll,
    maxAllPageSize,
    urlParams,
    streamError,
    isListReady,
  } = useGetOrderViewerList();

  // Despues del listado: el socket necesita saber si la grilla ya esta pintada para
  // decidir entre aplicar el frame o acumularlo.
  useOrderViewerSocket({ isListReady });

  const {
    montoNegociadoSoles,
    montoNegociadoDolares,
    operacionesEjecutadas,
  } = metadata;

  return (
    <div className='flex flex-col gap-4'>
      <div className='bg-white rounded-[10px] w-full px-[15px] py-4 lg:px-[26px]'>
        <div className='flex flex-wrap items-center justify-between gap-4'>
          <div className='flex items-center gap-3'>
            <BrokerSelector />
          </div>
          {lastUpdated && (
            <div className='flex flex-col items-end'>
              <span className='text-xs text-gray-500'>
                Fecha y hora de actualización: {lastUpdated}
              </span>
              <span className='text-xs text-gray-500'>
                Operaciones ejecutadas: {operacionesEjecutadas.toLocaleString('es-PE')}
              </span>
            </div>
          )}
        </div>
      </div>

      <VisorResumenCards
        montoNegociadoSoles={montoNegociadoSoles}
        montoNegociadoDolares={montoNegociadoDolares}
        operacionesEjecutadas={operacionesEjecutadas}
        isLoading={isLoadingOrderViewer}
      />

      <div className='bg-white rounded-[10px] w-full px-[15px] py-4 lg:px-[26px]'>
        <InstrumentTypeFilter />
      </div>

      {streamError && (
        <div className='rounded-[10px] border border-[#F5C2C7] bg-[#FDEDED] px-4 py-3 text-sm text-[#842029]'>
          {streamError}
        </div>
      )}

      <TableOrderViewer
        isLoadingOrderViewer={isLoadingOrderViewer}
        orderViewerList={orderViewerList}
        setUrlParams={setUrlParams}
        totalElementsOrderViewer={totalElementsOrderViewer}
        totalPagesOrderViewer={totalPagesOrderViewer}
        showAll={showAll}
        maxAllPageSize={maxAllPageSize}
        urlParams={urlParams}
      />
    </div>
  );
};
