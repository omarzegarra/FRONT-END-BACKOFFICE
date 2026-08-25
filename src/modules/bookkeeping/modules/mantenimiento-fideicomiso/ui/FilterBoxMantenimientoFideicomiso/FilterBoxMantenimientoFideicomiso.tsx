import { SearchIcon } from "@global/icons";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { useFilterBoxMantenimientoFideicomiso } from "./useFilterBoxMantenimientoFideicomiso";

export const FilterBoxMantenimientoFideicomiso = () => {

    const {
        control,
        handleSubmit,
        handleClean,
        isValid,
        isFetchingFideicomiso,
        filteredFideicomiso,
        searchFideicomiso,
        fideicomisoList,
        handleSearchFideicomiso
    } = useFilterBoxMantenimientoFideicomiso();

    return (
        <div className="bg-white w-full">

            <form
                onSubmit={handleSubmit}
                className="w-full px-4 py-6 flex flex-col md:flex-row items-end gap-4 rounded-b-xl"
            >
                <div className="w-full md:flex-1 min-w-0">
                    

                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">

                        <div className="w-full overflow-hidden text-ellipsis whitespace-nowrap">
                            <CustomSearchInput
                                name={`companyCode`}
                                control={control}
                                width="100%"
                                options={searchFideicomiso.length >= 2 ? filteredFideicomiso : fideicomisoList}
                                onSearch={handleSearchFideicomiso}
                                loading={isFetchingFideicomiso}
                                placeholder="Digite nombre de la empresa"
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
    
                    </div>
                </div>
            </form>

        </div>
    )

}