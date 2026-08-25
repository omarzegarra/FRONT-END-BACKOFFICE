import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useClientesContext } from "../../provider/ClientesProvider";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { useModalRegisterMassive } from "./useModalRegisterMassive";
import { TIPO_GENERACION_CP } from "modules/asambleas-saf/const/enums";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";

export const ModalRegisterMassive = () => {

    const { modalRegisterMassive: { open, closeModal }, listClientConfigCPMassive } = useClientesContext();

    const {
        control,
        handleSubmit,
        isValid,
        subjectCpTypeList,
        signatureTypes,
        errors: {signatoryEmail},
        showFuncGeneralFields,
        funcGeneralList, isFetchingFuncGeneralList,
        onSelectFuncGeneral,
        modalMethods,
        onConfirmAction
      } = useModalRegisterMassive();

    return (
        <CustomModal
            onClose={closeModal}
            open={open}
            width="800px"
        >

            <div className='flex flex-col gap-4 text-blue-400 mt-8'>
                <h3 className='font-bold text-xl lg:text-[32px] text-center'>
                    Registrar Representante Masivo
                </h3>

                <form
                    onSubmit={handleSubmit}
                    className='py-4 lg:px-[16px]'>
                    <div className='space-y-8'>
                        <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5'>


                            <>
                                <CustomSelectForms
                                    control={control}
                                    name='subjectCpType'
                                    label='Representante Carta Poder'
                                    width='100%'
                                    options={subjectCpTypeList.filter(obj => obj.value !== TIPO_GENERACION_CP.OTRO)}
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
                                    disabled
                                />
                                <CustomInput
                                    control={control}
                                    name='signatoryLastName'
                                    label='Apellidos'
                                    width='100%'
                                    disabled
                                />
                                <CustomInput
                                    control={control}
                                    name='signatoryDocNumber'
                                    label='DNI o Documento de Identidad'
                                    width='100%'
                                    disabled
                                />
                                <CustomInput
                                    control={control}
                                    name='signatoryPhoneNumber'
                                    label='Teléfono o Celular'
                                    width='100%'
                                    disabled
                                />
                                <CustomInput
                                    control={control}
                                    name='signatoryEmail'
                                    label='Email'
                                    width='100%'
                                    hasValidation
                                    errorMessage={signatoryEmail?.message || ""}
                                    disabled
                                />
                                <CustomSelectForms
                                    control={control}
                                    name='signatureType'
                                    label='Tipo de Firma'
                                    width='100%'
                                    options={signatureTypes}
                                />
                            </>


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
            </div>

            <CustomModalConfirmation
                            onClose={modalMethods.closeModal}
                            open={modalMethods.open}
                            onConfirm={onConfirmAction}
                            title='Confirmar Masivo Representante Clientes'
                            content={'¿Está seguro que desea configurar la representación de ' + listClientConfigCPMassive.length + ' clientes?'}
                            question=''
                        />

        </CustomModal>
    )
}
