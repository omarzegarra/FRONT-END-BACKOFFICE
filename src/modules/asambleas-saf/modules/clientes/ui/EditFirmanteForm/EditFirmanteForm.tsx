import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton'
import { useClientesContext } from '../../provider/ClientesProvider'
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput'
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms'
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput'
import { HABILITACION_CP_ADD_FIRMANTE } from '../../const/client-config'
import { useEditFirmanteForm } from './useEditFirmanteForm'
import { IGetSignatoryDataFormatted } from '../../interface/clients.interface'

interface Props {
  data: IGetSignatoryDataFormatted;
}

export const EditFirmanteForm = ({data}: Props) => {
  const {
    control,
    handleSubmit,
    isValid,
    subjectCpTypeList,
    officialList,
    isFetchingOfficialList,
    participantList,
    isFetchingParticipantList,
    signatureTypes,
    showEnabledCPFields,
    officialIsSelected,
    selectOfficial,
    fieldsSignatureEnabled, 
    errors: {signatoryEmail},
    showFuncGeneralFields,
    funcGeneralList, isFetchingFuncGeneralList,
    onSelectFuncGeneral
  } = useEditFirmanteForm({data});
  const { modalEditClienteFirmante: { closeModal } } = useClientesContext();

  return (
    <form
      onSubmit={handleSubmit}
      className='py-4 lg:px-[16px]'>
      <div className='space-y-8'>
        <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5'>
          <CustomSearchInput
            control={control}
            name='officialCode'
            label='Funcionario'
            width='100%'
            options={officialList}
            loading={isFetchingOfficialList}
            onSelect={selectOfficial}
            disabled
          />
          <CustomSearchInput
            control={control}
            name='clientCode'
            label='Partícipe'
            width='100%'
            options={participantList}
            loading={isFetchingParticipantList}
            disabled
          />
          <CustomSelectForms
            control={control}
            name="cpEnabled"
            label='Genera Carta Poder'
            width='100%'
            options={HABILITACION_CP_ADD_FIRMANTE}
            disabled={!officialIsSelected}
          />
          {
            showEnabledCPFields && (
              <>
                <CustomSelectForms
                  control={control}
                  name='subjectCpType'
                  label='Representante Carta Poder'
                  width='100%'
                  options={subjectCpTypeList}
                />

                {
                  showFuncGeneralFields && (
                    <CustomSearchInput
                      control={control}
                      name='funcGeneral'
                      label='Funcionarios Generales'
                      width='100%'
                      options={funcGeneralList}
                      loading={isFetchingFuncGeneralList}
                      onSelect={onSelectFuncGeneral}
                    />
                  )
                }

                <CustomInput
                  control={control}
                  name='signatoryName'
                  label='Nombres'
                  width='100%'
                  disabled={!officialIsSelected || !fieldsSignatureEnabled}
                />
                <CustomInput
                  control={control}
                  name='signatoryLastName'
                  label='Apellidos'
                  width='100%'
                  disabled={!officialIsSelected || !fieldsSignatureEnabled}
                />
                <CustomInput
                  control={control}
                  name='signatoryDocNumber'
                  label='DNI o Documento de Identidad'
                  width='100%'
                  disabled={!officialIsSelected || !fieldsSignatureEnabled}
                />
                <CustomInput
                  control={control}
                  name='signatoryPhoneNumber'
                  label='Teléfono o Celular'
                  width='100%'
                  disabled={!officialIsSelected || !fieldsSignatureEnabled}
                />
                <CustomInput
                  control={control}
                  name='signatoryEmail'
                  label='Email'
                  width='100%'
                  hasValidation
                  errorMessage={signatoryEmail?.message || ""}
                  disabled={!officialIsSelected || !fieldsSignatureEnabled}
                />
                <CustomSelectForms
                  control={control}
                  name='signatureType'
                  label='Tipo de Firma'
                  width='100%'
                  options={signatureTypes}
                />
              </>
            )
          }
        </div>

      </div>
      <div className='lg:flex lg:justify-center w-full xl:ml-auto gap-x-4 mt-8'>
        <CustomButton
          onClick={closeModal}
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
  )
}
