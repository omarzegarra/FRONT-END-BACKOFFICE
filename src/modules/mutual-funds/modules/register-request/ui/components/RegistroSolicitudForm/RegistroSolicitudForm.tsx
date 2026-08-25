"use client"

import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton"
import { CustomSearchInput } from "../../../../../atoms/CustomSearchInput/CustomSearchInput"
import { useRegistroSolicitudForm } from "./useRegistroSolicitudForm"
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput"
import { ImportantNoteModal } from "../ImportantNoteModal/ImportantNoteModal"
import { useRouter } from "next/navigation"
import { CustomInput2 } from "../../../atoms/CustomInput/CustomInput"

export const RegistroSolicitudForm = () => {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    investmentFundList,
    isFetchingInvesmentFundList,
    isFetchingParticipants,
    participantsList,
    isFetchingPromotor,
    setSearchParticipant,
    selectInvestmentFundCode,
    selectPromotorCode,
    fundInfoMessage,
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
        className='px-[15px] py-4 lg:px-[26px] lg:w-[70%] mx-auto'>
        <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-2'>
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
          <CustomInput
            control={control}
            backgroundColor="#F3F3FA"
            name="official"
            label="Funcionario"
            isLoading={isFetchingPromotor}
            width='100%'
            disabled={true}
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
            width='100%'
            disabled={true}
          />
          <CustomInput2
            control={control}
            name="investmentAmount"
            label="Importe de inversión"
            type="number"
            hasValidation
            placeholder="Digite importe"
            width='100%'
          />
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
