import { SearchIcon } from '@global/icons';
import { Checkbox } from '@mui/material';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { SETUP_TAB } from 'modules/conciliations-saf/conciliation-cavali/const';
import { useConciliarCavaliActions } from 'modules/conciliations-saf/conciliation-cavali/hooks/useConciliarCavaliActions';
import { useConciliarCavaliContext } from 'modules/conciliations-saf/conciliation-cavali/provider/ConciliarCavaliProvider';
import { useFilterParamDiff } from 'modules/conciliations-saf/conciliation-cavali/store/useFilterParamDiff';

export const ConciliarCavaliFilters = () => {
    const { reload, conciliar, exportarExcel } = useConciliarCavaliActions();
    const { filterDetalladoCheck, setFilterDetalladoCheck, filterResumidoCheck, setFilterResumidoCheck } = useFilterParamDiff();
    const { setupTabValue } = useConciliarCavaliContext();

    const handleCheckboxDetalladoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFilterDetalladoCheck(e.target.checked ? "1" : "0");
    };

    const handleCheckboxResumidoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFilterResumidoCheck(e.target.checked ? "1" : "0");
    };

    const detalladoTitle = "Mostrar solo diferencia de cuotas diferente de cero";
    const resumidoTitle = "Mostrar solo diferencias de cuotas por fondo";

    return (
        <div className='flex flex-row justify-between items-center'>
            <div className='px-[15px] py-4 lg:px-[26px]'>
                <label className='flex items-center gap-2'>
                    <Checkbox
                        checked={setupTabValue == SETUP_TAB.DETALLADO.ID ? filterDetalladoCheck === "1" : filterResumidoCheck === "1"}
                        onChange={setupTabValue == SETUP_TAB.DETALLADO.ID ? handleCheckboxDetalladoChange : handleCheckboxResumidoChange}
                        sx={{
                            "& .MuiSvgIcon-root": {
                                borderRadius: "50%",
                            },
                            color: "#6b7280",
                            "&.Mui-checked": {
                                color: "#2563eb",
                            },
                        }}
                    />
                    <span className='text-lg text-black'>
                        {setupTabValue == SETUP_TAB.DETALLADO.ID ? detalladoTitle : resumidoTitle}
                    </span>
                </label>
            </div>
            <div className='p-4 grid grid-cols-2 items-center lg:flex lg:justify-end xl:max-w-[80%] xl:ml-auto gap-x-4 gap-y-4 mt-8'>
                <CustomButton
                    variant='primary'
                    sizes='sm'
                    type='button'
                    onClick={reload}
                >
                    <SearchIcon className='text-base text-white' />
                    Consultar
                </CustomButton>
                <CustomButton
                    variant='outline'
                    sizes='sm'
                    type='button'
                    onClick={conciliar}>
                    Conciliar
                </CustomButton>
                <CustomButton
                    variant='outline'
                    sizes='sm'
                    type='button'
                    onClick={exportarExcel}>
                    Exportar
                </CustomButton>
            </div>
        </div>
    )
}
