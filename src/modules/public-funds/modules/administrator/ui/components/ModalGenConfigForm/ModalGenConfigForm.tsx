import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useModalGenConfigForm } from './useModalGenConfigForm';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomInput } from 'modules/public-funds/modules/simulator/atoms/CustomInput';
import { CustomDatePicker } from 'modules/public-funds/modules/simulator/atoms/CustomDatePicker';
import { CustomSelectStandalone } from '@ui/Atoms/CustomSelectStandalone/CustomSelectStandalone';
import { CURRENCIES, PAYMENT_FREQUENCY } from '../../../const/SetupFundConst';
import { formatNumber, formatNumberDecimal, formatObjToOptionsSelect } from 'modules/public-funds/modules/simulator/utils/formatUtils';
import { CustomModalConfirmation } from '@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation';
import { Chip, Tooltip } from '@mui/material';


interface IModalGenConfigForm {
  isOpen: boolean;
  onClose: () => void;
}

export const ModalGenConfigForm = ({
  isOpen,
  onClose,
}: IModalGenConfigForm) => {

  const {
    control,
    currency,
    setCurrency,
    payFreq,
    setPayFreq,
    onBlurFundField,
    isFetchingF86ConfigFund,
    isFetchingGenConfigFund,
    isValid,
    errors,
    handleSubmit,
    genConfigFundRequest,
    modalMethods,
    onCloseConfirm,
    onConfirmAction
  } = useModalGenConfigForm();


  return (
    <CustomModal
      onClose={onClose}
      open={isOpen}
      width='800px'
    >
      <form
        onSubmit={handleSubmit}
        className='px-4 py-4'>

        <div className="flex items-center gap-3 mb-[20px]">
          <h3 className="font-bold text-[20px] text-blue-400 lg:text-[32px]">
            {!!genConfigFundRequest ? "Editar Registro" : "Agregar Registro"}
          </h3>

          <div className="flex gap-2 ml-auto mr-5">
            <Chip label="Visual" variant='outlined' sx={{
              backgroundColor: "white",
              borderColor: "#000"
            }} />
            <Chip label="Afecta Cálculo" variant='outlined' sx={{
              backgroundColor: "#c6eff5ff",
              borderColor: "#000"
            }} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-[15px] gap-x-5">
          <CustomInput
            width="100%"
            name="invFundCode"
            control={control}
            label="Código de Fondo"
            placeholder="Digite código de fondo"
            type="string"
            errorMessage={errors.invFundCode?.message}
            hasValidation
            onChange={formatNumber}
            onBlur={onBlurFundField}
            disabled={!!genConfigFundRequest ? true : false}
            variant='secondary'
            isLoading={isFetchingGenConfigFund}
          />
          <CustomInput
            width="100%"
            name="invFundName"
            control={control}
            label="Nombre de Fondo"
            backgroundColor='#F5F5F5'
            variant='secondary'
            isLoading={isFetchingF86ConfigFund}
            disabled
          />

          <CustomSelectStandalone
            width="100%"
            label="Moneda"
            options={formatObjToOptionsSelect(CURRENCIES)}
            value={currency}
            onChange={setCurrency}
            variant='secondary'
          />

          <Tooltip leaveDelay={500} placement={"right"}
            title="Si el fondo solo tiene fase operativa, la Fecha Inicio Preoperativa debe ser igual a la Fecha Inicio Operativa.">
            <div>
              <CustomDatePicker
                name='iniPreopeDate'
                label='Fecha Inicio Preoperativa'
                control={control}
                width='100%'
                floatingLabelText={false}
                hasValidation
                backgroundColor='#c6eff5ff'
              />
            </div>

          </Tooltip>


          <div className="grid grid-cols-2 gap-x-3">
            <CustomInput
              width='100%'
              name="teaPreOpe"
              control={control}
              label="TEA Preoperativa"
              variant='secondary'
              placeholder='Digite TEA Pre.'
              onChange={formatNumberDecimal}
              hasValidation
              errorMessage={errors.teaPreOpe?.message}
            />

            <CustomInput
              name="teaOpe"
              width='100%'
              control={control}
              label="TEA Operativa"
              variant='secondary'
              placeholder='Digite TEA Ope.'
              onChange={formatNumberDecimal}
              hasValidation
              errorMessage={errors.teaOpe?.message}
              backgroundColor='#c6eff5ff'
            />


          </div>

          <Tooltip title={'Si el fondo solo tiene fase operativa, la Fecha Inicio Preoperativa debe ser igual a la Fecha Inicio Operativa.'}
            leaveDelay={500} placement={'right'}>
            <div>
              <CustomDatePicker
                name='iniOpeDate'
                label='Fecha Inicio Operativa'
                control={control}
                width='100%'
                floatingLabelText={false}
                hasValidation
                backgroundColor='#c6eff5ff'
                errorMessage={errors.iniOpeDate?.message}
              />
            </div>
          </Tooltip>

          <CustomInput
            width="100%"
            name="periodStay"
            control={control}
            label="Plazo"
            placeholder="Digite el plazo"
            variant='secondary'
            onChange={formatNumber}
            hasValidation
            errorMessage={errors.periodStay?.message}
          />

          <CustomDatePicker
            name='limitSimDate'
            label='Fecha Límite Simulador'
            control={control}
            floatingLabelText={false}
            hasValidation
            backgroundColor='#c6eff5ff'
          //errorMessage={errors.limitSimDate?.message}
          />

          <CustomSelectStandalone
            width="100%"
            label="Frecuencia de Utilidad"
            options={formatObjToOptionsSelect(PAYMENT_FREQUENCY)}
            value={payFreq}
            onChange={setPayFreq}
            variant='secondary'
          />

          <CustomInput
            name="minQuotes"
            width="100%"
            onChange={formatNumber}
            control={control}
            label="Cuotas Mínimas"
            placeholder="Digite las cuotas mínimas"
            variant='secondary'
            hasValidation
            errorMessage={errors.minQuotes?.message}
            backgroundColor='#c6eff5ff'
          />

        </div>
        <div
          className={`grid grid-cols-1 gap-y-[10px] gap-x-5 mt-[30px] sm:grid-cols-2`}
        >
          <CustomButton
            type="button"
            variant="outline"
            onClick={onClose}
          >
            Cancelar
          </CustomButton>
          <CustomButton
            type="submit"
            disabled={!isValid}
          >
            {!!genConfigFundRequest
              ? 'Actualizar'
              : 'Guardar'
            }
          </CustomButton>
        </div>
      </form>

      <CustomModalConfirmation
        onClose={onCloseConfirm}
        open={modalMethods.open}
        onConfirm={onConfirmAction}
        title='Confirmar Registro'
        content='¿Está seguro que desea grabar el registro?'
        question=''
      />

    </CustomModal>
  );
};
