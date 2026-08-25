import { CustomSearchInput } from "modules/mutual-funds/atoms/CustomSearchInput/CustomSearchInput";
import { useFilterBoxReportesContablesST } from "./useFilterBoxReportesContablesST";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";

export const FilterBoxReportesContablesST = () => {

    const {
        handleSubmit,
        control,

        searchPatrimonio,
        filteredPatrimonio,
        handleSearchPatrimonio,
        isFetchingPatrimonios,
        patrimonioList

    } = useFilterBoxReportesContablesST();

    return (
        <div className="bg-white w-full">

            <form onSubmit={handleSubmit} className="px-4 py-6">
                <div className="grid grid-cols-12 gap-4 items-start">
                    <div className="col-span-12 lg:col-span-8">
                        <CustomSearchInput
                            name="patrimonio"
                            label="Patrimonio"
                            control={control}
                            width="100%"
                            options={searchPatrimonio.length >= 2? filteredPatrimonio: patrimonioList}
                            onSearch={handleSearchPatrimonio}
                            loading={isFetchingPatrimonios}
                            placeholder="Digite nombre de la empresa"
                            variant="primary"
                        />
                    </div>

                    <div className="col-span-2 md:col-span-2">
                        <CustomDatePicker
                            name="periodo"
                            label="Periodo"
                            control={control}
                            width="100%"
                            // view="monthYear"
                        />
                    </div>

                    <div className="col-span-2 md:col-span-2">
                        <button
                            className="w-full h-12 btn-white-blue"
                            type="submit"
                        >
                            Generar
                        </button>
                    </div>
                </div>
            </form>

        </div>
    )

}