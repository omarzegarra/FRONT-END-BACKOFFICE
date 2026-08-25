"use client"

import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton"
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput"
import { useRegistroSolicitudForm } from "./useRegistroSolicitudForm"
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms"
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput"
import { CustomDatePickerDisableDates } from "@ui/Atoms/CustomDatePicker/CustomDatePickerDisableDates"
import { CustomCheckboxWithInfo } from "@ui/Atoms/CustomCheckboxWithInfo/CustomCheckboxWithInfo"
import { RadioGroupForm } from "@ui/Atoms/RadioGroupForm"
import { ImportantNoteModal } from "../ImportantNoteModal/ImportantNoteModal"
import { useRouter } from "next/navigation"
import { PLACEMENT_TYPE, placementTypeOptions } from "modules/public-funds/const"
import { CustomInput2 } from "../../../atoms/CustomInput/CustomInput"
import { formatNumber } from "modules/public-funds/utils/formatUtils"

export const RegistroSolicitudForm = () => {
  const router = useRouter();

  const {
    control,
    placementType,
    handleSubmit,
    investmentFundList,
    isFetchingInvesmentFundList,
    isFetchingParticipants,
    participantsList,
    isFetchingPromotor,
    infoFondo,
    isFetchingInfoFondo,
    paymentOrigins,
    isFetchingPaymentOrigins,
    paymentOriginDetails,
    isFetchingPaymentOriginsDetails,
    quotasEnabled,
    paymentOrigin,
    setSearchParticipant,
    selectInvestmentFundCode,
    selectPromotorCode,
    shouldDisableDate,
    isFetchingFechasBloqueadas,
    isFetchingInfoQuota,
    fundInfoMessage,
    hasExtraInvestmentEnabled,
    extraInvestmentMessage,
    isFetchingInvesmentCommissions,
    errors,
    isValid,
    importantNoteModal,
  } = useRegistroSolicitudForm();
  return (
    <>
      {
        importantNoteModal.open && (
          <ImportantNoteModal isOpen={importantNoteModal.open} onClose={importantNoteModal.closeModal} />
        )
      }
      <form
        onSubmit={handleSubmit}
        className='px-[15px] py-4 lg:px-[26px]'>
        <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4'>
          <CustomSelectForms
            name="placementType"
            control={control}
            label='Tipo de colocador'
            options={placementTypeOptions}
            width='100%'
          />
          <CustomSearchInput
            name='participant'
            label='Partícipe'
            options={participantsList}
            placeholder='Buscar partícipe'
            loading={isFetchingParticipants}
            control={control}
            onSearch={setSearchParticipant}
            onSelect={selectPromotorCode}
            width='100%'
          />
          <CustomSearchInput
            name='investmentFund'
            label='Fondo de inversión'
            options={investmentFundList}
            placeholder='Buscar fondo'
            loading={isFetchingInvesmentFundList}
            onSelect={selectInvestmentFundCode}
            control={control}
            hasInfoMessage
            infoMessage={fundInfoMessage}
            width='100%'
          />
          <CustomInput
            control={control}
            name="currency"
            label="Moneda"
            backgroundColor="#F3F3FA"
            isLoading={isFetchingInfoFondo}
            width='100%'
            disabled={true}
          />
          <CustomInput
            control={control}
            backgroundColor="#F3F3FA"
            name="official"
            label="Funcionario"
            isLoading={isFetchingPromotor}
            width='100%'
            disabled={true}
          />
          <CustomDatePickerDisableDates
            name='investmentDate'
            label='Fecha de Inversión'
            disableWeekends
            hasValidation
            isLoading={isFetchingFechasBloqueadas}
            shouldDisableDate={shouldDisableDate}
            minDate={(!!infoFondo && infoFondo.fechaIniPreoperativa) ? infoFondo.fechaIniPreoperativa : ""}
            maxDate={(!!infoFondo && infoFondo.fechaFinOperativa) ? infoFondo.fechaFinOperativa : ""}
            control={control}
            width='100%'
          />
          <CustomInput2
            control={control}
            name="quotas"
            label="Cuotas"
            type="number"
            hasValidation
            placeholder="Digite cuotas"
            onChange={formatNumber}
            width='100%'
            disabled={!quotasEnabled}
            errorMessage={errors.quotas?.message}
          />
          <CustomCheckboxWithInfo
            control={control}
            name="hasExtraInvestment"
            label="¿Tiene inversión adicional?"
            className={`text-black gap-x-4 ${!hasExtraInvestmentEnabled ? 'opacity-50' : ''}`}
            disabled={!hasExtraInvestmentEnabled}
            hasInfoMessage
            infoMessage={extraInvestmentMessage}
            rounded
          />
          <CustomInput
            control={control}
            name="quotaValue"
            label="Valor cuota"
            backgroundColor="#F3F3FA"
            placeholder="Valor cuota"
            isLoading={isFetchingInfoQuota}
            width='100%'
            disabled={true}
          />
          <CustomInput
            control={control}
            name="investmentAmount"
            label="Importe de la inversión"
            placeholder="0.00"
            backgroundColor="#F3F3FA"
            isLoading={isFetchingInvesmentCommissions}
            width='100%'
            disabled={true}
          />
          <CustomInput
            control={control}
            name="comissions"
            label={placementType == PLACEMENT_TYPE.propio ? "Comisiones de colocación" : "Comisiones de intermediación"}
            placeholder="0.00"
            backgroundColor="#F3F3FA"
            isLoading={isFetchingInvesmentCommissions}
            width='100%'
            disabled={true}
          />
          <CustomInput
            control={control}
            name="depositAmount"
            label="Importe a depositar"
            placeholder="0.00"
            backgroundColor="#F3F3FA"
            isLoading={isFetchingInvesmentCommissions}
            width='100%'
            disabled={true}
          />
          <CustomSelectForms
            control={control}
            name="paymentOrigin"
            label="Procedencia de abono"
            options={paymentOrigins}
            isLoading={isFetchingPaymentOrigins}
            width='100%'
          />
          {
            !isFetchingPaymentOriginsDetails && paymentOrigin && paymentOrigin == "1" && (
              <RadioGroupForm
                name="paymentOriginDetails"
                control={control}
                options={paymentOriginDetails}
                label="Tipo de inversión"
              />
            )
          }
        </div>
        <div className='lg:flex lg:justify-center w-full xl:ml-auto gap-x-4 mt-8'>
          <CustomButton
            onClick={() => router.back()}
            variant='outline'
            type='button'>
            Cancelar
          </CustomButton>
          <CustomButton
            type='submit'
            disabled={!isValid}>
            Guardar
          </CustomButton>
        </div>
      </form>
    </>
  )
}
