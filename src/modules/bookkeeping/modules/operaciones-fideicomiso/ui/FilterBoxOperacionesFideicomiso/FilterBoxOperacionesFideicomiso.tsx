import { SearchIcon } from "@global/icons";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { useFilterBoxOperacionesFideicomiso } from "./useFilterBoxOperacionesFideicomiso";
import { ESTADO_OPERACIONES } from "../../const/estado-operaciones.const";

export const FilterBoxOperacionesFideicomiso = () => {
    const {
        control,
        handleSubmit,
        searchTerm,
        filteredCompanies,
        companiesList,
        handleSearchCompanies,
        isSearching,
        isFetchingCompanies,
        handleProcesar,
        handleClean,
        setSelectedCompanyId
    } = useFilterBoxOperacionesFideicomiso();

    return (
        <div className="bg-white w-full">
            <form
                onSubmit={handleSubmit}
                className="w-full px-4 py-6 flex flex-col md:flex-row items-end gap-4 rounded-b-xl"
            >

                {/* Fideicomiso */}
                <div className="w-full md:flex-1 min-w-0">
                    <CustomSearchInput
                        name="company"
                        control={control}
                        width="100%"
                        options={searchTerm.length >= 2 ? filteredCompanies : companiesList}
                        onSearch={handleSearchCompanies}
                        onOptionSelect={(option) => {
                            if (option?.value) {
                                setSelectedCompanyId(option.value);
                            }
                        }}
                        loading={isSearching || isFetchingCompanies}
                        placeholder="Fideicomiso/Patrimonio"
                    />
                </div>

                {/* Estado */}
                <div className="w-full md:w-[250px]">
                    <CustomSelectForms
                        name="estado"
                        label="Seleccione un estado"
                        control={control}
                        options={ESTADO_OPERACIONES}
                        width="100%"
                        variant="secondary"
                    />
                </div>

                {/* Botones */}
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <button
                        className="w-full lg:w-[200px] h-12 btn-blue"
                        type="submit"
                    >
                    <SearchIcon className="text-white text-[17px]" />
                    <span>Filtrar</span>
                    </button>

                    <button
                        className="w-full lg:w-[200px] h-12 btn-white-blue"
                        type="button"
                        disabled={true}
                        onClick={handleProcesar}
                    >
                        Procesar
                    </button>
                    <button
                        className="w-full lg:w-[200px] h-12 btn-white-blue"
                        type="button"
                        onClick={handleClean}
                    >
                        Limpiar
                    </button>
                </div>

            </form>

        </div>
    )
}