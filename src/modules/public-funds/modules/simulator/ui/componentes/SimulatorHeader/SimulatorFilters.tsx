import { PrinterIcon } from "@global/icons";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomSelectStandalone } from "@ui/Atoms/CustomSelectStandalone/CustomSelectStandalone";
import { investmentTypeOptions, personTypeOptions } from "../../../const";
import { useSimulatorFilters } from "./useSimulatorFilters";
import { RadioGroupForm } from "@ui/Atoms/RadioGroupForm";
import { useSimulatorContext } from "../../../provider/SimulatorProvider";
import { CustomInput } from "../../../atoms/CustomInput";
import { formatNumberSigns } from "../../../utils/formatUtils";
import { CustomDatePickerDisableDates } from "@ui/Atoms/CustomDatePicker/CustomDatePickerDisableDates";

const SimulatorFilters = () => {

  const {
    control,
    investmentType,
    fundsList,
    fundConfig,
    isFetchingInvFundList,
    isFetchingInvFundConfig,
    shouldDisableDate,
    isFetchingFechasBloqueadas,
    handleOnMonthChange,
    errors,
    isValid,
    infoMessage,
    isFetchingFundByDateConfig,
    handleSubmit,
    isPendingCalculate,
    handleOnExport,
    onBlurFieldClient,
    personType,
    setPersonType,
    handleOnFundChange,
    isFetchingParticipants,
    participantsList,
    setSearchParticipant
  } = useSimulatorFilters();

  const { scheduleSimulation, showSimulation } = useSimulatorContext();

  return (
    <div className='bg-white rounded-[10px] w-full'>
      <form
        onSubmit={handleSubmit}
        className='px-[15px] py-4 lg:px-[26px]'>
        <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4'>

          <RadioGroupForm
            name="investmentType"
            control={control}
            options={investmentTypeOptions}
            label="Tipo de Inversión"
          />

          <CustomSearchInput
            name='investmentFund'
            label='Fondo de Inversión'
            options={fundsList}
            placeholder='Buscar fondo'
            loading={isFetchingInvFundList}
            control={control}
            width='100%'
            variant='secondary'
            onOptionSelect={handleOnFundChange}
          />

          <CustomInput
            control={control}
            name='currency'
            label='Moneda'
            width='100%'
            placeholder=''
            variant='secondary'
            backgroundColor='#F5F5F5'
            isLoading={isFetchingInvFundConfig}
            disabled
          />

          <CustomInput
            control={control}
            name='periodicity'
            label='Periodicidad de Utilidades'
            width='100%'
            placeholder=''
            variant='secondary'
            backgroundColor='#F5F5F5'
            isLoading={isFetchingInvFundConfig}
            disabled
          />

          {(investmentType === '2'
            ? <CustomSearchInput
              name='clientCode'
              label='Cliente'
              options={participantsList}
              placeholder='Buscar participe'
              loading={isFetchingParticipants}
              control={control}
              onSearch={setSearchParticipant}
              onSelect={onBlurFieldClient}
              variant="secondary"
              width='100%'
            />
            : <></>
          )}

          <CustomDatePickerDisableDates
            name='investmentDate'
            label='Fecha de Inversión'
            control={control}
            width='100%'
            floatingLabelText={false}
            minDate={fundConfig?.fechaIniPreoperativa ?? new Date()}
            maxDate={fundConfig?.fechaFinOperativa ?? new Date()}
            isLoading={isFetchingFechasBloqueadas}
            shouldDisableDate={shouldDisableDate}
            disableWeekends
            onMonthChange={handleOnMonthChange}
            disablePast
            hasValidation
            errorMessage={errors.investmentDate?.message}
            infoMessage={isFetchingFundByDateConfig ? "Cargando ..." : infoMessage}
          />

          <CustomSelectStandalone
            label='Tipo de Persona'
            options={personTypeOptions}
            onChange={setPersonType}
            value={personType}
            width='100%'
            variant='secondary'
          />

          <CustomInput
            control={control}
            name='invAmount'
            label='Monto de Inversión'
            width='100%'
            placeholder=''
            variant='secondary'
            errorMessage={errors.invAmount?.message}
            hasValidation
            onChange={formatNumberSigns}
          />


        </div>
        <div className='grid grid-cols-2 items-center lg:flex lg:justify-end xl:max-w-[80%] xl:ml-auto gap-x-4 gap-y-4 mt-4'>
          <CustomButton
            variant='primary'
            sizes='sm'
            type='submit'
            className="w-full md:w-fit md:px-20"
            disabled={!isValid || isPendingCalculate}>
            Calcular
          </CustomButton>
          <CustomButton
            variant='outline'
            sizes='sm'
            type='button'
            className="w-full md:w-fit md:px-20"
            disabled={!isValid || isPendingCalculate || !showSimulation}
            onClick={() => handleOnExport(scheduleSimulation)}>
            <PrinterIcon className='text-base text-blue-200' />
            Imprimir
          </CustomButton>
        </div>
      </form>
    </div>
  );
}

export default SimulatorFilters