import { SearchIcon } from "@global/icons";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { useFilterBoxAssetManagementResum } from "./useFilterBoxAssetManagementResum";
import { PdfOutlineIcon } from "@global/icons/PdfOutlineIcon";
import { ExcelOutlineIcon } from "@global/icons/ExcelOutlineIcon";

export const FilterBoxAssetManagementResum = () => {
    const {
        control,
        handleSubmit,
        searchTerm,
        filteredCompanies,
        companiesList,
        handleSearchCompanies,
        isSearching,
        isFetchingCompanies,
        isValid,
        handleClean,
        handleDownloadReport,
        handleDownloadReportExcel
    } = useFilterBoxAssetManagementResum();

    return (
        <div className="bg-white w-full">
            <form
                onSubmit={handleSubmit}
                className="w-full px-4 py-6 flex flex-col md:flex-row items-end gap-4 rounded-b-xl"
            >
                <div className="w-full md:flex-1 min-w-0">
                    <div className="w-full overflow-hidden text-ellipsis whitespace-nowrap">
                        <CustomSearchInput
                            name={`company`}
                            control={control}
                            width="100%"
                            options={searchTerm.length >= 2 ? filteredCompanies : companiesList}
                            onSearch={handleSearchCompanies}
                            loading={isSearching || isFetchingCompanies}
                            placeholder="Digite nombre de la empresa"
                        />
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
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
						className='w-full lg:w-[90px] h-12 flex items-center justify-center gap-2 rounded-xl transition-colors duration-200 border-2 border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white'
						type='button'
                        onClick={handleDownloadReport}>
						<PdfOutlineIcon sx={{ fontSize: 24, color: "currentColor" }} />
					</button>

                    <button
						className='w-full lg:w-[90px] h-12 flex items-center justify-center gap-2 rounded-xl transition-colors duration-200 border-2 border-[#2E7D32] text-[#2E7D32] hover:bg-[#2E7D32] hover:text-white'
						type='button'
                        onClick={handleDownloadReportExcel}>
						<ExcelOutlineIcon sx={{ fontSize: 24, color: "currentColor" }} />
					</button>
                </div>

            </form>

        </div>
    )
}