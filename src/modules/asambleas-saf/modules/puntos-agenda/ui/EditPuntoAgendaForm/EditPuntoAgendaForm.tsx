import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton'
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker'
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms'
import { QUORUM_TYPES } from '../../const'
import { usePuntosAgendaContext } from '../../provider/PuntosAgendaProvider'
import { CustomMultipleSelect } from '@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect'
import { useEditPuntoAgendaForm } from './useEditPuntoAgendaForm'
import { CustomTextarea } from '@ui/Atoms/CustomTextarea/CustomTextarea'
import { Typography } from '@mui/material'
import { IGetPuntoAgendaDataFormatted } from '../../interface/puntos-agenda'
import { CustomCheckboxController } from '@ui/Atoms/CustomCheckboxController/CustomCheckboxController'

interface Props {
  puntoAgenda: IGetPuntoAgendaDataFormatted
}

export const EditPuntoAgendaForm = ({puntoAgenda}: Props) => {
  const {
    control,
    handleSubmit,
    isValid,
    fundList,
    isFetchingFundList
  } = useEditPuntoAgendaForm(puntoAgenda);
  
  const { modalEditPuntoAgenda: { closeModal } } = usePuntosAgendaContext();

  return (
    <form
      onSubmit={handleSubmit}
      className='py-4 lg:px-[16px]'>
      <div className='space-y-4'>
        <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5'>
          <CustomDatePicker
            name="year"
            control={control}
            label='Año'
            view='year'
            width='100%'
          />
          <CustomSelectForms
            control={control}
            name="quorumType"
            label="Tipo de quórum"
            options={QUORUM_TYPES}
            width='100%'
          />
        </div>
        <div className='w-full'>
          <CustomTextarea
            control={control}
            name="description"
            label="Descripción"
            width='100%'
            classNameTextarea='bg-[#F3F3FA]'
            classNameContainer='!min-h-[100px]'
          />
        </div>
        <div className="grid grid-cols-1 gap-y-[1px] gap-x-5">
          <Typography component="label" variant="secondaryLabel">
            Asignación de Fondos
          </Typography>
          <CustomMultipleSelect
            name="fundCodes"
            placeholder='--Seleccione--'
            control={control}
            items={fundList}
            isMultiSelect={true}
            height='h-[100px]'
            hasSelectAll={true}
            isLoading={isFetchingFundList}
          />
        </div>

        <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5'>
                  <CustomCheckboxController
                    control={control}
                    name="derechoSep"
                    label="¿Derecho de Separación?"
                  />
                  <CustomCheckboxController
                    control={control}
                    name="closeConfig"
                    label="Configuración Finalizada"
                  />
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
