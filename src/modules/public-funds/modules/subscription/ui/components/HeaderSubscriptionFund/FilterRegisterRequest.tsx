import { AddSquareIcon, SearchIcon } from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { useFilterRegisterRequest } from "./useFilterRegisterRequest";
import { CustomSelectStandalone } from "@ui/Atoms/CustomSelectStandalone/CustomSelectStandalone";
import { useSubscriptionContext } from "../../../provider/SubscriptionFundProvider";
import { useRouter } from "next/navigation";
import { IPlacementType, Perfiles } from "modules/public-funds/interfaces/public-funds.interface";
import { INGRESO_CONSULTA_ROUTES, placementTypeOptions } from "modules/public-funds/const";
import { verificarUserAgentSAF } from "../../../services/subscription.service";
import { toast } from "react-toastify";
import { isDecemberHoliday, isTimeBeforeTo } from "modules/public-funds/utils";
import { DownloadIcon } from "@global/icons/DownloadIcon";
import { useVerifyPermisosExportar } from "../../../hooks/useVerifyPermisosExportar";
import { useDownloadExcel } from "../../../hooks/useDownloadExcel";
import { CustomDatePickerClearable } from "@ui/Atoms/CustomDatePicker/CustomDatePickerClearable";
import { useAuthStore } from "@global/store/auth/useAuthStore";


export const FilterSubscriptionFund = () => {
  const { user } = useAuthStore();
  const router = useRouter();

  const {
    control,
    setSearch,
    handleSubmit,
    participantsList,
    isFetchingInvesmentFundList,
    investmentFundList,
    statusList,
    isFetchingParticipants,
    handleResetForm,
  } = useFilterRegisterRequest();

  const { placementType, setPlacementType, perfil } = useSubscriptionContext();
  const { permExport } = useVerifyPermisosExportar();
  const { downloadExcel } = useDownloadExcel();

  const handlePlacementTypeChange = (value: IPlacementType) => {
    handleResetForm();
    setPlacementType(value);
  }

  const handleRegisterNewRequest = async () => {

    if ((isDecemberHoliday() && !isTimeBeforeTo(12)) || (!isDecemberHoliday() && !isTimeBeforeTo(16))) {
      const { data } = await verificarUserAgentSAF(user);
      if (data == null) {
        toast.error("Fuera de horario de registro");
        return;
      }
    }

    router.push(INGRESO_CONSULTA_ROUTES.registrar)
  }

  return (
    <div className='bg-white rounded-[10px] w-full'>
      <form
        onSubmit={handleSubmit}
        className='px-[15px] py-4 lg:px-[26px]'>
        <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4'>
          <CustomSelectStandalone
            label='Tipo de colocador'
            options={placementTypeOptions}
            onChange={handlePlacementTypeChange}
            value={placementType}
            width='100%'
          />
          <CustomSearchInput
            name='investmentFund'
            label='Fondo de inversión'
            options={investmentFundList}
            placeholder='Buscar fondo'
            loading={isFetchingInvesmentFundList}
            control={control}
            width='100%'
          />
          <CustomDatePickerClearable
            name='registerDate'
            label='Fecha de Registro'
            control={control}
            width='100%'
            clearable
          />
          <CustomDatePickerClearable
            name='investmentDate'
            label='Fecha de Inversión'
            control={control}
            width='100%'
            clearable
          />
          <CustomSearchInput
            name='participant'
            label='Partícipe'
            options={participantsList}
            control={control}
            width='100%'
            placeholder='Buscar partícipe'
            loading={isFetchingParticipants}
            onSearch={setSearch}
          />
          <CustomSearchInput
            name='status'
            label='Estado'
            placeholder="Filtrar por estado"
            options={statusList}
            control={control}
            width='100%'
          />
        </div>
        <div className='grid grid-cols-2 items-center lg:flex lg:justify-end xl:max-w-[80%] xl:ml-auto gap-x-4 gap-y-4 mt-8'>
          <CustomButton
            variant='primary'
            sizes='sm'
            type='submit'
            className='h-10'>
            <SearchIcon className='text-base text-white' />
            Buscar
          </CustomButton>
          <CustomButton
            variant='outline'
            sizes='sm'
            type='button'
            className='h-full'
            onClick={handleResetForm}>
            Limpiar
          </CustomButton>
          {
            (
              (perfil === Perfiles.FUNCIONARIO || perfil == Perfiles.CONSULTA || perfil == Perfiles.LEGAL) &&
              permExport != null
            ) &&
            <CustomButton
              variant='outline'
              sizes='sm'
              type='button'
              className='h-full gap-x-2.5'
              onClick={() => downloadExcel(perfil == Perfiles.LEGAL)}>
              <DownloadIcon className='text-base' fill="#154597" />
              Exportar
            </CustomButton>
          }
          {
            (perfil === Perfiles.FUNCIONARIO) &&
            <CustomButton
              variant='success'
              sizes='sm'
              type='button'
              className='h-full gap-x-2.5'
              onClick={handleRegisterNewRequest}>
              <AddSquareIcon className='text-base' />
              Nueva Inversión
            </CustomButton>
          }
        </div>
      </form>
    </div>
  );
}
