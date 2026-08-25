import { useFilterBoxObligaciones } from './useFilterBoxObligaciones';
import { SearchIcon } from '@global/icons';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';

export const FilterBoxObligaciones = () => {

    const {
        control,
        handleSubmit,
        companiesList,
        estadosList,
        tiposList,
    } = useFilterBoxObligaciones();

    return (
        <form
            onSubmit={handleSubmit}
            className='bg-white w-full px-4 py-6 sm:grid sm:grid-cols-1 md:grid-cols-2 sm:gap-4 xl:grid-cols-4 space-y-4 sm:space-y-0 rounded-b-xl'>

            {/* Botón Buscar - Izquierda */}
            <div className='col-span-1 flex items-end justify-start'>
                <button 
                    className='w-full lg:w-[150px] h-12 btn-blue' 
                    type='submit'
                >
                    <SearchIcon className='text-white text-[17px]' />
                    <span className='block'>Buscar</span>
                </button>
            </div>

            {/* Estado - Centro */}
            <CustomSelectForms
                name='estado'
                control={control}
                options={estadosList}
                label='Estado:'
                width='100%'
                containerClassName='col-span-1'
            />

            {/* Seleccionable Empresa - Derecha */}
            <CustomSelectForms
                name='company'
                control={control}
                options={companiesList}
                label='Seleccione la empresa:'
                width='100%'
                containerClassName='col-span-1'
            />

            {/* Tipo de Obligación - Extrema derecha */}
            <CustomSelectForms
                name='tipoObligacion'
                control={control}
                options={tiposList}
                label='Tipo de Obligación:'
                width='100%'
                containerClassName='col-span-1'
            />

        </form>
    );
};