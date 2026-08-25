import { Controller } from 'react-hook-form';
import { TextField, Typography } from '@mui/material';
import { AddSquareIcon, SearchIcon } from '@global/icons';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useFilterBoxPlantillas } from './useFilterBoxPlantillas';
import { PlantillasFilterSchema } from '../../schemas/plantillas-filter.schema';

const ESTADO_OPTIONS = [
  { value: 'PENDING',  label: 'Pendiente' },
  { value: 'APPROVED', label: 'Aprobada' },
  { value: 'REJECTED', label: 'Rechazada' },
  { value: 'PAUSED',   label: 'Pausada' },
];

const CATEGORIA_OPTIONS = [
  { value: 'MARKETING',      label: 'Marketing' },
  { value: 'UTILITY',        label: 'Utilidad' },
  { value: 'AUTHENTICATION', label: 'Autenticación' },
];

interface Props {
  onNuevaPlantilla: () => void;
}

export const FilterBoxPlantillas = ({ onNuevaPlantilla }: Props) => {
  const { control, handleSubmit, handleLimpiar } = useFilterBoxPlantillas();

  return (
    <form
      className='sm:grid sm:grid-cols-1 md:grid-cols-2 sm:gap-4 xl:grid-cols-3 space-y-4 sm:space-y-0 bg-white w-full px-4 py-6 rounded-b-xl'
      onSubmit={handleSubmit}>

      {/* Buscar por nombre */}
      <div className='relative'>
        <Typography component='label' variant='primaryLabel'>
          Nombre:
        </Typography>
        <Controller
          name='search'
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              placeholder='Buscar por nombre'
              sx={{
                width: '100%',
                '& .MuiInputBase-root': {
                  height: '50px',
                  borderRadius: '10px',
                  backgroundColor: 'white',
                },
                '& .MuiInputBase-input': {
                  paddingTop: '18px',
                  paddingBottom: '4px',
                  paddingLeft: '15px',
                  fontSize: '14px',
                },
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#1164E7',
                  borderWidth: '1px',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#1164E7' },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#1164E7' },
              }}
            />
          )}
        />
      </div>

      {/* Estado */}
      <CustomSelectForms<PlantillasFilterSchema>
        control={control}
        name='estado'
        label='Estado:'
        options={ESTADO_OPTIONS}
        width='100%'
        disabledDefaultValue={false}
      />

      {/* Categoría */}
      <CustomSelectForms<PlantillasFilterSchema>
        control={control}
        name='categoria'
        label='Categoría:'
        options={CATEGORIA_OPTIONS}
        width='100%'
        disabledDefaultValue={false}
      />

      {/* Acciones */}
      <div className='flex flex-col sm:flex-row items-center gap-4 w-full justify-end sm:col-span-1 md:col-span-2 xl:col-span-3'>
        <button className='w-full lg:w-[200px] h-12 btn-blue' type='submit'>
          <SearchIcon />
          <span className='block'>Buscar</span>
        </button>

        <button
          className='w-full lg:w-[200px] h-12 btn-white-blue'
          type='button'
          onClick={handleLimpiar}>
          Limpiar
        </button>

        <button
          className='w-full lg:w-[200px] h-12 btn-white-blue space-x-2'
          type='button'
          onClick={onNuevaPlantilla}>
          <AddSquareIcon fill='#1164E7' />
          <span className='block'>Nueva plantilla</span>
        </button>
      </div>
    </form>
  );
};
