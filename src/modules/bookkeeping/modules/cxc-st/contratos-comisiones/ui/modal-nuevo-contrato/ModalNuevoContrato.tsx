import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalNuevoContrato } from "./useModalNuevoContrato";
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomCheckboxRadio } from "@ui/Atoms/CustomCheckboxRadio/CustomCheckboxRadio";

interface IModalNuevoContrato {
    isOpen: boolean;
    onClose: () => void;
}

export const ModalNuevoContrato = ({
    isOpen,
    onClose
}: IModalNuevoContrato) => {

    const {
        handleClose,
        control,
        handleSave,
        isValid,
        crv,
        cirpl,
        setCrv,
        setCirpl
    } = useModalNuevoContrato(onClose);

    return (
        <CustomModal
            onClose={ handleClose }
            open={ isOpen }
            width="650px"
        >
            <h3 className="font-semibold text-xl text-blue-900 lg:text-2xl">
                Nuevo contrato
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                <CustomInput
                    name="numContrato"
                    label="N°"
                    variant="secondary"
                    hasValidation
                    control={control}
                    width="100%"
                    placeholder="Digitar Numero de Contrato"
                />

                <CustomInput
                    name="originador"
                    label="Originador"
                    variant="secondary"
                    hasValidation
                    control={control}
                    width="100%"
                    placeholder="Digitar Originador"
                />

                <CustomInput
                    name="nombreCliente"
                    label="Cliente"
                    variant="secondary"
                    hasValidation
                    control={control}
                    width="100%"
                    placeholder="Digitar Cliente"
                />

                <CustomInput
                    name="ruc"
                    label="RUC"
                    variant="secondary"
                    hasValidation
                    control={control}
                    width="100%"
                    placeholder="RUC"
                />

                <CustomInput
                    name="domicilio"
                    label="Domicilio"
                    variant="secondary"
                    hasValidation
                    control={control}
                    width="100%"
                    placeholder="Domicilio"
                    classNameContainer="lg:col-span-2"
                />

                <CustomInput
                    name="correoFacturacion"
                    label="Correo para la facturación"
                    variant="secondary"
                    hasValidation
                    control={control}
                    width="100%"
                    placeholder="Correo para la facturación"
                />

                <CustomInput
                    name="numTelefono"
                    label="N° de teléfono"
                    variant="secondary"
                    hasValidation
                    control={control}
                    width="100%"
                    placeholder="N° de teléfono"
                />

                <div className="lg:col-span-2 border-t border-gray-200 pt-4">
                    <h4 className="font-semibold text-lg text-blue-900 lg:text-xl mb-4">
                        Representante Legal
                    </h4>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <CustomInput
                            name="nombreRepresentante"
                            label="Nombre"
                            variant="secondary"
                            control={control}
                            hasValidation
                            width="100%"
                            placeholder="Nombre"
                        />

                        <CustomInput
                            name="dniRepresentante"
                            label="DNI"
                            variant="secondary"
                            control={control}
                            hasValidation
                            width="100%"
                            placeholder="DNI"
                        />

                        <CustomInput
                            name="poderesInscritos"
                            label="Poderes inscritos"
                            variant="secondary"
                            control={control}
                            hasValidation
                            width="100%"
                            placeholder="Poderes inscritos"
                            classNameContainer="lg:col-span-2"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:col-span-2">
                    <CustomCheckboxRadio
                        name="crv"
                        control={control}
                        label="CRV"
                    />
                    <CustomCheckboxRadio
                        name="cirpl"
                        control={control}
                        label="CIRPL"
                    />
                </div>

                {crv && (
                    <div className="lg:col-span-2 border-t border-gray-200 pt-4">
                        <h4 className="font-semibold text-lg text-blue-900 lg:text-xl mb-4">
                            Datos adicionales
                        </h4>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <CustomInput
                                name="montoAdicional"
                                label="Monto Adicional"
                                variant="secondary"
                                control={control}
                                width="100%"
                                placeholder="0.00"
                            />

                            <CustomInput
                                name="comision"
                                label="Comisión"
                                variant="secondary"
                                control={control}
                                width="100%"
                                placeholder="0%"
                            />

                            <CustomInput
                                name="plazo"
                                label="Plazo"
                                variant="secondary"
                                control={control}
                                width="100%"
                                placeholder="Digite el plazo"
                            />

                            <CustomInput
                                name="destinatario"
                                label="Destinatario"
                                variant="secondary"
                                control={control}
                                width="100%"
                                placeholder="Digite el destinatario"
                            />

                            <CustomInput
                                name="bienFideicometido"
                                label="Bien"
                                variant="secondary"
                                control={control}
                                hasValidation
                                width="100%"
                                placeholder="Digite el bien fideicometido"
                                classNameContainer="lg:col-span-2"
                            />

                            <CustomInput
                                name="regimenOferta"
                                label="Régimen de Oferta"
                                variant="secondary"
                                control={control}
                                hasValidation
                                width="100%"
                                placeholder="Digite el régimen de oferta"
                                classNameContainer="lg:col-span-2"
                            />
                        </div>
                    </div>
                )}

                <div className="flex justify-center lg:col-span-2 mt-4">
                    <div className="flex gap-4 w-2/3">
                        <CustomButton
                            variant="outline"
                            onClick={onClose}
                            className="flex-1"
                        >
                            Cancelar
                        </CustomButton>

                        <CustomButton
                            variant="primary"
                            onClick={handleSave}
                            disabled={!isValid}
                            className="flex-1"
                        >
                            Crear
                        </CustomButton>
                    </div>
                </div>

            </div>
        </CustomModal>
    )
}