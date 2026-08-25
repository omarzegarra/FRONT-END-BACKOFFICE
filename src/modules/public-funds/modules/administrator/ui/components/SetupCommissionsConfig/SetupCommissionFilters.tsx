import { CustomSelectStandalone } from "@ui/Atoms/CustomSelectStandalone/CustomSelectStandalone";
import { REGIMEN_TYPE } from "../../../const/SetupFundConst";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { AddSquareIcon, DownloadArrowIcon } from "@global/icons";
import { useSetupCommissionFilters } from "./useSetupCommissionFilters";
import { formatObjToOptionsSelect } from "modules/public-funds/modules/simulator/utils/formatUtils";

const SetupCommissionFilters = () => {

  const { regimeType, handleOnChange, modalCommConfigForm, handleOnExport } = useSetupCommissionFilters();

  return (
    <div className='bg-white rounded-[10px] w-full'>
      <form
        className='px-[15px] py-4 lg:px-[26px]'>
        <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4'>

          <CustomSelectStandalone
            label='Tipo de Fondo'
            options={formatObjToOptionsSelect(REGIMEN_TYPE)}
            onChange={handleOnChange}
            value={regimeType}
            width='100%'
          />

          <CustomButton
            variant='outline'
            sizes='sm'
            type='button'
            className="w-full h-full"
            onClick={handleOnExport}
          >
            <DownloadArrowIcon className='' />
            Exportar
          </CustomButton>

          <CustomButton
            variant='primary'
            sizes='sm'
            type='button'
            className="w-full h-full"
            onClick={modalCommConfigForm.openModal}
          >
            <AddSquareIcon />
            Agregar
          </CustomButton>

        </div>

      </form>

    </div>
  );
}

export default SetupCommissionFilters