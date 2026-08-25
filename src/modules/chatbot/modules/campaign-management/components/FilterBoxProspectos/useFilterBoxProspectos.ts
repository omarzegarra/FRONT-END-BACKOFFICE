import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { prospectosSchema, ProspectosSchema } from '../../schemas/prospectos.schema';
import { useProspectosFilterStore } from '../../store/useProspectosFilterStore';

export const useFilterBoxProspectos = () => {
  const { setFilters, resetFilters, resetPage } = useProspectosFilterStore();

  const { control, handleSubmit, reset } = useForm<ProspectosSchema>({
    resolver: yupResolver(prospectosSchema),
    defaultValues: { nombre: '', telefono: '', origen: '', recibirChatbot: '', contactado: '', fechaDesde: '', fechaHasta: '' },
  });

  const onSubmit = (data: ProspectosSchema) => {
    resetPage();
    setFilters({
      nombre:        data.nombre        ?? '',
      telefono:      data.telefono      ?? '',
      origen:        data.origen        ?? '',
      recibirChatbot: data.recibirChatbot ?? '',
      contactado:    data.contactado    ?? '',
      fechaDesde:    data.fechaDesde    ?? '',
      fechaHasta:    data.fechaHasta    ?? '',
    });
  };

  const handleLimpiar = () => {
    reset();
    resetPage();
    resetFilters();
  };

  return {
    control,
    handleSubmit: handleSubmit(onSubmit),
    handleLimpiar,
  };
};
