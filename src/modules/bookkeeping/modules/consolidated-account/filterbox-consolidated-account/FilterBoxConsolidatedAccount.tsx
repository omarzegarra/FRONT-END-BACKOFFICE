import { DownloadArrowIcon } from "@global/icons";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { useFilterBoxConsolidatedAccount } from "./useFilterBoxConsolidatedAccount";
import { SyncCardsIcon } from "@global/icons/SyncCardsIcon";

export const FilterBoxConsolidatedAccount = () => {

    const { control, handleSubmit, handleClean, handleConsolidadoExport } = useFilterBoxConsolidatedAccount();

    return (
        <form
            onSubmit={handleSubmit}
            className='bg-white w-full px-4 py-6 space-y-6 rounded-b-xl'>

            <div className="flex flex-col gap-4 md:flex-row md:items-end w-full">

                <div className="w-full md:w-[270px] md:shrink-0">
                    <CustomDatePicker 
                        name="dateInit" 
                        label="Periodo: " 
                        control={control} 
                        width="100%" 
                        view="year"/>
                </div>

            </div>
            
            <div className='col-span-2 md:col-span-1 xl:col-span-4 flex flex-col md:flex-row items-center justify-end gap-4 w-full '>
                <button 
                    className='w-full xl:w-[200px] h-12 btn-blue'
                    type="submit">
                    <SyncCardsIcon className="text-white text-[17px]"/>
                    <span className="block ">Actualizar</span>
                </button>
                <button 
                    className="w-full lg:w-[200px] h-12 btn-white-blue" 
                    onClick={handleClean} 
                    type="button">Limpiar</button>
                <button 
                    className='w-full xl:w-[200px] h-12 btn-white-blue' 
                    onClick={handleConsolidadoExport}
                    type='button'>
                    <DownloadArrowIcon />
                    <span className='block'>Exportar</span>
                </button>
            </div>
        </form>
    );
};