import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useClientesOrdenesQuery } from '../../hooks/useClientesOrdenesQuery';
import { useOrdenesStore } from '../../store/useOrdenesStore';

interface FiltersForm {
  tipoFiltro: string;
  codCliente: string;
  fechaDesde: string;
  fechaHasta: string;
  firmado: string;
}

const DEFAULT_VALUES: FiltersForm = {
  tipoFiltro: '',
  codCliente: '',
  fechaDesde: '',
  fechaHasta: '',
  firmado: '',
};

export const useFiltersOrdenes = () => {
  const { setBodyRequest, setUrlParams, setHasSearched, resetState } = useOrdenesStore();
  const [searchCliente, setSearchCliente] = useState('');
  const { clienteOptions, isFetchingClientes } = useClientesOrdenesQuery(searchCliente);

  const { control, handleSubmit, reset } = useForm<FiltersForm>({
    defaultValues: DEFAULT_VALUES,
  });

  const onSubmit = (data: FiltersForm) => {
    const firmadoValue =
      data.firmado === 'true' ? true : data.firmado === 'false' ? false : null;

    setBodyRequest({
      codCliente: data.codCliente ? Number(data.codCliente) : undefined,
      fechaDesde: data.fechaDesde || undefined,
      fechaHasta: data.fechaHasta || undefined,
      tipoFiltro: data.tipoFiltro || undefined,
      firmado: firmadoValue,
    });
    setUrlParams({ page: 1 });
    setHasSearched(true);
  };

  const onReset = () => {
    reset(DEFAULT_VALUES);
    setSearchCliente('');
    resetState();
  };

  return {
    control,
    handleSubmit,
    onSubmit,
    onReset,
    clienteOptions,
    isFetchingClientes,
    setSearchCliente,
  };
};
