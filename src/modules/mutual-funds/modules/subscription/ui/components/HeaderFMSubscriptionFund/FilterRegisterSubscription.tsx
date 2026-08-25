import { AddSquareIcon, SearchIcon } from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { useFilterRegisterSubscription } from "./useFilterRegisterSubscription";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { CustomDatePickerClearable } from "@ui/Atoms/CustomDatePicker/CustomDatePickerClearable";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useFMSubscriptionContext } from "../../../provider/FMSubscriptionFundProvider";
import { verificarUserAgentSAF } from "../../../services/subscription.service";
import { isDecemberHoliday, isTimeBeforeTo } from "modules/mutual-funds/utils";
import { Perfiles } from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { CANAL_FILTER_OPTIONS, INGRESO_CONSULTA_ROUTES } from "modules/mutual-funds/const";


export const FilterRegisterSubscription = () => {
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
  } = useFilterRegisterSubscription();

  const { perfil } = useFMSubscriptionContext();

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
          {
            perfil === Perfiles.TESORERIA && (
              <CustomSearchInput
                name='canal'
                label='Canal'
                placeholder="Filtrar por canal"
                options={CANAL_FILTER_OPTIONS}
                control={control}
                width='100%'
              />
            )
          }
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
