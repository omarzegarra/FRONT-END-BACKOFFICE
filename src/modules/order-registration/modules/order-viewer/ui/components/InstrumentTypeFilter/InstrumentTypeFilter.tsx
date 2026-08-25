import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { DownloadArrowIcon } from '@global/icons';
import { ModalDownloadHistory } from '../ModalDownloadHistory/ModalDownloadHistory';
import { BROKER_OPTIONS, INSTRUMENT_TYPE_OPTIONS, OPERATION_TYPE_OPTIONS, useInstrumentTypeFilter } from './useInstrumentTypeFilter';

export const InstrumentTypeFilter = () => {
  const {
    urlParams,
    setUrlParams,
    modalHistoryMethods,
    handleDaylyReport,
    isDownloadingOrderReport,
  } = useInstrumentTypeFilter();

  return (
    <>
      <div className='flex flex-wrap items-center gap-4'>
        <div className='flex-1 min-w-[200px]'>
          <label className='block text-xs text-[#14205B] mb-1'>Tipo de instrumento</label>
          <select
            value={urlParams.tipoAccion}
            onChange={(e) => setUrlParams({ tipoAccion: e.target.value as '' | 'AC' | 'COUPA', page: 1 })}
            className='w-full border border-[#2F4374] rounded-[10px] px-4 py-2.5 text-sm text-[#14205B] bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1164E7]'
          >
            {INSTRUMENT_TYPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div className='flex-1 min-w-[200px]'>
          <label className='block text-xs text-[#14205B] mb-1'>Tipo de operación</label>
          <select
            value={urlParams.tipo}
            onChange={(e) => setUrlParams({ tipo: e.target.value as '' | 'compras' | 'ventas', page: 1 })}
            className='w-full border border-[#2F4374] rounded-[10px] px-4 py-2.5 text-sm text-[#14205B] bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1164E7]'
          >
            {OPERATION_TYPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        
        <div className='flex items-end gap-3 pb-0.5'>
          <CustomButton
            type='button'
            sizes='sm'
            variant='outline'
            className='gap-x-2.5'
            onClick={handleDaylyReport}
            disabled={isDownloadingOrderReport}>
            <DownloadArrowIcon className='text-base text-blue-200' />
            Descargar día
          </CustomButton>
          <CustomButton
            type='button'
            sizes='sm'
            variant='outline'
            className='gap-x-2.5'
            onClick={modalHistoryMethods.openModal}
            disabled={isDownloadingOrderReport}>
            <DownloadArrowIcon className='text-base text-blue-200' />
            Descargar histórico
          </CustomButton>
        </div>
      </div>

      <ModalDownloadHistory
        isOpen={modalHistoryMethods.open}
        onClose={modalHistoryMethods.closeModal}
      />
    </>
  );
};
