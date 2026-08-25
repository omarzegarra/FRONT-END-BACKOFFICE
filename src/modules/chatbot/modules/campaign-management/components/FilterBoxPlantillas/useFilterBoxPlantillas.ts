import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { plantillasFilterSchema, PlantillasFilterSchema } from '../../schemas/plantillas-filter.schema';
import { useTemplatesFilterStore } from '../../store/useTemplatesFilterStore';

export const useFilterBoxPlantillas = () => {
  const { setFilters, resetFilters } = useTemplatesFilterStore();

  const { control, handleSubmit, reset } = useForm<PlantillasFilterSchema>({
    resolver: yupResolver(plantillasFilterSchema),
    defaultValues: { search: '', estado: '', categoria: '' },
  });

  const onSubmit = (data: PlantillasFilterSchema) => {
    setFilters({
      search: data.search ?? '',
      estado: data.estado ?? '',
      categoria: data.categoria ?? '',
    });
  };

  const handleLimpiar = () => {
    reset();
    resetFilters();
  };

  return {
    control,
    handleSubmit: handleSubmit(onSubmit),
    handleLimpiar,
  };
};
