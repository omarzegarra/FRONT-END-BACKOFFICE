import { SearchIcon } from "@global/icons";
import { PlusCircleIcon, PlusIcon } from "@heroicons/react/24/outline";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { useFilterBoxTipoServicioFideicomiso } from "./useFilterBoxTipoServicioFideicomiso";
import { ModalNuevoTipoServicio } from "../ModalNuevoTipoServicio/ModalNuevoTipoServicio";

export const FilterBoxTipoServicioFideicomiso = () => {
    
    const {
        modalNuevoTipoServicio,
        handleSubmit,
        control,
        searchTipoServicio,
        filteredTipoServicio,
        handleSearchTipoServicios,
        isFetchingTipoServicio,
        isValid,
        handleClean,
        tipoServicioList
    } = useFilterBoxTipoServicioFideicomiso();

    return (
        <div className="bg-white w-full">

            <ModalNuevoTipoServicio
                open={modalNuevoTipoServicio.open}
                onClose={modalNuevoTipoServicio.closeModal}
            />

            <form
                onSubmit={handleSubmit}
                className="w-full px-4 py-6 flex flex-col md:flex-row items-end gap-4 rounded-b-xl"
            >
                <div className="w-full md:flex-1 min-w-0">
                
                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">

                        <div className="w-full overflow-hidden text-ellipsis whitespace-nowrap">
                            <CustomSearchInput
                                name={`tipoServicio`}
                                control={control}
                                width="100%"
                                options={searchTipoServicio.length >= 2 ? filteredTipoServicio : tipoServicioList}
                                onSearch={handleSearchTipoServicios}
                                loading={isFetchingTipoServicio}
                                placeholder="Tipo de Servicio"
                            />
                        </div>
                    
                        <button
                            className='w-full lg:w-[200px] h-12 btn-blue'
                            type='submit'
                            disabled={!isValid}>
                            <SearchIcon className='text-white text-[17px]' />
                            <span className='block'>Buscar</span>
                        </button>
    
                        <button
                            className='w-full lg:w-[200px] h-12 btn-white-blue'
                            type='button'
                            onClick={handleClean}>
                            Limpiar
                        </button>

                        <button
                            className='w-full lg:w-[200px] h-12 btn-blue'
                            onClick={() => modalNuevoTipoServicio.openModal()}
                        >
                            <span className='block'>Nuevo</span>
                        </button>
    
                    </div>
                </div>
            </form>
            
        </div>
    )
}