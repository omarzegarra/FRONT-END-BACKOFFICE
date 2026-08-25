'use client';

import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { useFiltersOrdenes } from './useFiltersOrdenes';

const TIPO_FILTRO_OPTIONS = [
  { label: 'TODOS', value: '' },
  { label: 'RENTA FIJA', value: 'M' },
  { label: 'ORDEN REPORTE', value: 'R' },
  { label: 'RENTA VARIABLE', value: 'S' },
];

const FIRMADO_OPTIONS = [
  { label: 'TODOS', value: '' },
  { label: 'FIRMADO', value: 'true' },
  { label: 'SIN FIRMAR', value: 'false' },
];

export const FiltersOrdenes = () => {
  const {
    control,
    handleSubmit,
    onSubmit,
    onReset,
    clienteOptions,
    isFetchingClientes,
    setSearchCliente,
  } = useFiltersOrdenes();

  return (
    <div className='bg-white rounded-[10px] w-full'>
      <form onSubmit={handleSubmit(onSubmit)} className='px-[15px] py-4 lg:px-[26px]'>
        <div className='grid grid-cols-2 gap-x-[10px] gap-y-3 lg:grid-cols-3 xl:grid-cols-5'>
          <CustomSelectForms
            name='tipoFiltro'
            label='Tipo:'
            options={TIPO_FILTRO_OPTIONS}
            control={control}
          />
          <CustomSearchInput
            name='codCliente'
            label='Cliente:'
            options={clienteOptions}
            control={control}
            onSearch={setSearchCliente}
            loading={isFetchingClientes}
            placeholder='Buscar por nombre o código'
            width='100%'
          />
          <CustomDatePicker
            name='fechaDesde'
            label='Desde:'
            control={control}
          />
          <CustomDatePicker
            name='fechaHasta'
            label='Hasta:'
            control={control}
          />
          <CustomSelectForms
            name='firmado'
            label='Firmado:'
            options={FIRMADO_OPTIONS}
            control={control}
          />
        </div>

        <div className='flex justify-end flex-wrap gap-x-4 mt-5'>
          <CustomButton variant='primary' type='submit'>
            Buscar
          </CustomButton>
          <CustomButton variant='outline' type='button' onClick={onReset}>
            Limpiar
          </CustomButton>
        </div>
      </form>
    </div>
  );
};
