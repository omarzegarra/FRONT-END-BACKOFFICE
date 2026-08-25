import { Controller } from 'react-hook-form';
import { TextField, Typography } from '@mui/material';
import { AddSquareIcon, SearchIcon, UserSquareIcon } from '@global/icons';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useFilterBoxProspectos } from './useFilterBoxProspectos';
import { ProspectosSchema } from '../../schemas/prospectos.schema';

const ORIGEN_OPTIONS = [
  { value: 'INSTAGRAM_CORIL',   label: 'Instagram Coril SAB' },
  { value: 'INSTAGRAM_BOLSAPP', label: 'Instagram Bolsapp'   },
  { value: 'TIKTOK',            label: 'TikTok'              },
  { value: 'OTROS',             label: 'Otros'               },
];

const ESTADO_OPTIONS = [
  { value: 'true',  label: 'Activo' },
  { value: 'false', label: 'Inactivo' },
];

const CONTACTADO_OPTIONS = [
  { value: 'true',  label: 'Sí' },
  { value: 'false', label: 'No' },
];

const INPUT_SX = {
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
};

interface Props {
  onNuevoProspecto: () => void;
  onGestionarFuncionarios: () => void;
}

export const FilterBoxProspectos = ({ onNuevoProspecto, onGestionarFuncionarios }: Props) => {
  const { control, handleSubmit, handleLimpiar } = useFilterBoxProspectos();

  return (
    <form
      className='sm:grid sm:grid-cols-1 md:grid-cols-2 sm:gap-4 xl:grid-cols-4 space-y-4 sm:space-y-0 bg-white w-full px-4 py-6 rounded-b-xl'
      onSubmit={handleSubmit}>

      {/* Nombre */}
      <div className='relative'>
        <Typography component='label' variant='primaryLabel'>
          Nombre:
        </Typography>
        <Controller
          name='nombre'
          control={control}
          render={({ field }) => (
            <TextField {...field} placeholder='Buscar por nombre' sx={INPUT_SX} />
          )}
        />
      </div>

      {/* Teléfono */}
      <div className='relative'>
        <Typography component='label' variant='primaryLabel'>
          Teléfono:
        </Typography>
        <Controller
          name='telefono'
          control={control}
          render={({ field }) => (
            <TextField {...field} placeholder='Ej: +51999888777' sx={INPUT_SX} />
          )}
        />
      </div>

      {/* Origen */}
      <CustomSelectForms<ProspectosSchema>
        control={control}
        name='origen'
        label='Origen:'
        options={ORIGEN_OPTIONS}
        width='100%'
        disabledDefaultValue={false}
      />

      {/* Estado */}
      <CustomSelectForms<ProspectosSchema>
        control={control}
        name='recibirChatbot'
        label='Estado:'
        options={ESTADO_OPTIONS}
        width='100%'
        disabledDefaultValue={false}
      />

      {/* Contactado */}
      <CustomSelectForms<ProspectosSchema>
        control={control}
        name='contactado'
        label='Contactado:'
        options={CONTACTADO_OPTIONS}
        width='100%'
        disabledDefaultValue={false}
      />

      {/* Fecha desde */}
      <div className='relative'>
        <Typography component='label' variant='primaryLabel'>
          Fecha desde:
        </Typography>
        <Controller
          name='fechaDesde'
          control={control}
          render={({ field }) => (
            <TextField {...field} type='date' sx={INPUT_SX} />
          )}
        />
      </div>

      {/* Fecha hasta */}
      <div className='relative'>
        <Typography component='label' variant='primaryLabel'>
          Fecha hasta:
        </Typography>
        <Controller
          name='fechaHasta'
          control={control}
          render={({ field }) => (
            <TextField {...field} type='date' sx={INPUT_SX} />
          )}
        />
      </div>

      {/* Acciones */}
      <div className='flex flex-col sm:flex-row items-center gap-4 w-full justify-end sm:col-span-1 md:col-span-2 xl:col-span-4'>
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
          onClick={onNuevoProspecto}>
          <AddSquareIcon fill='#1164E7' />
          <span className='block'>Nuevo prospecto</span>
        </button>

        <button
          className='w-full lg:w-[200px] h-12 btn-white-blue space-x-2'
          type='button'
          onClick={onGestionarFuncionarios}>
          <UserSquareIcon fill='#1164E7' />
          <span className='block'>Funcionarios</span>
        </button>
      </div>
    </form>
  );
};
