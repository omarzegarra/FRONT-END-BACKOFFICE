import { useWatch } from 'react-hook-form';
import { useModalNuevaCuenta } from './useModalNuevaCuenta';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';

interface IModalNuevaCuentaProps {
	onClose?: () => void;
	open?: boolean;
	assetToEdit?: any;
}

export const ModalNuevaCuenta = ({ open, onClose, assetToEdit }: IModalNuevaCuentaProps) => {
    const { 
        control, 
        handleSubmit, 
        isValid, 
        tipoCuentaList 
    } = useModalNuevaCuenta(onClose, assetToEdit, open);

    const elemento = (useWatch({ control, name: 'elemento' }) ?? '').toString();
    const rubroCta = (useWatch({ control, name: 'rubroCta' }) ?? '').toString();
    const subCuenta = (useWatch({ control, name: 'subCuenta' }) ?? '').toString();
    const division  = (useWatch({ control, name: 'divisionaria' }) ?? '').toString();
    const subDiv = (useWatch({ control, name: 'subDivisionaria' }) ?? '').toString();

    const pRubroCta = elemento;
    const pSubCuenta = elemento + rubroCta;
    const pDivision = elemento + rubroCta + subCuenta;
    const pSubDiv = elemento + rubroCta + subCuenta + division;
    const heredado = (pSubDiv + subDiv).padEnd(6, '0').slice(0, 6);

    const disRubroCta = !!assetToEdit || elemento.length < 1;
    const disSubCuenta = !!assetToEdit || rubroCta.length < 1;
    const disDivision = !!assetToEdit || subCuenta.length < 1;
    const disSubDiv = !!assetToEdit || division.length < 1;
    const disAs400 = !!assetToEdit || subDiv.length < 2;
    

    return (
        <CustomModal width="800px" open={ open } onClose={ onClose }>

            <form className='flex flex-col gap-4' onSubmit={ handleSubmit }>
                
                <h3 className='font-medium text-xl text-blue-400 lg:text-3xl'>
                    { assetToEdit ? "Editar patrimonio" : "Registro nuevo" }
                </h3>

                <div className="sm:grid-cols-3 lg:grid-cols-6 gap-4 w-full">
                    <div className="relative">
                        <CustomInput
                            name='nombreCuenta' 
                            label='Nombre de la cuenta'
                            variant='secondary' 
                            control={ control } 
                            width='100%'
                            placeholder='Digite el nombre de la cuenta' 
                            maxLength={ 200 }
                        />
                    </div>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4'>
                    <CustomInput 
                        name="elemento" 
                        label="Elemento" 
                        variant="secondary"
                        control={ control } 
                        width="100%" 
                        placeholder="0"
                        type="number" 
                        maxLength={ 1 } 
                    />

                    <CustomInput 
                        name="rubroCta" 
                        label="Rubro o cuenta" 
                        variant="secondary"
                        control={ control } 
                        width="100%" 
                        placeholder="0"
                        type="number" 
                        maxLength={ 1 } 
                        disabled={ disRubroCta }
                        prefix={ pRubroCta || undefined } 
                    />

                    <CustomInput 
                        name="subCuenta" 
                        label="Sub Cuenta" 
                        variant="secondary"
                        control={ control } 
                        width="100%" 
                        placeholder="0"
                        type="number" 
                        maxLength={ 1 } 
                        disabled={ disSubCuenta }
                        prefix={ pSubCuenta || undefined } 
                    />

                    <CustomInput 
                        name="divisionaria" 
                        label="Divisionaria" 
                        variant="secondary"
                        control={ control } 
                        width="100%" 
                        placeholder="0"
                        type="number" 
                        maxLength={ 1 } 
                        disabled={ disDivision }
                        prefix={ pDivision || undefined } 
                    />

                    <CustomInput 
                        name="subDivisionaria" 
                        label="Sub Divisionaria" 
                        variant="secondary"
                        control={ control } 
                        width="100%" 
                        placeholder="00"
                        type="number" 
                        maxLength={ 2 } 
                        disabled={ disSubDiv }
                        prefix={ pSubDiv || undefined } 
                    />

                </div>

                <div className="sm:grid-cols-3 lg:grid-cols-6 gap-4 w-full">
                    <div className="relative">
                        <CustomInput 
                            name="as400" 
                            label="AS400" 
                            variant="secondary"
                            control={ control } 
                            width="100%" 
                            placeholder="0000"
                            type="number" 
                            maxLength={ 4 } 
                            disabled={ disAs400 }
                            // currencySymbol={ heredado } 
                            prefix={ heredado }
                        />
                    </div>
                </div>

                <div className="sm:grid-cols-3 lg:grid-cols-6 gap-4 w-full">
                    <CustomSelectForms 
                        name="tipoCuentaNueva" 
                        label="Tipo de cuenta"
                        variant="secondary" 
                        control={ control } 
                        width="100%" 
                        options={ tipoCuentaList } 
                    />
                </div>

                <div className='grid grid-cols-1 gap-y-2 lg:gap-x-6 lg:grid-cols-2'>
                    <CustomButton 
                        variant='outline' 
                        onClick={ onClose }
                    >
                        Cancelar
                    </CustomButton>
                    <CustomButton 
                        type='submit' 
                        disabled={ !isValid }
                    >
                        { assetToEdit ? "Editar cuentas" : "Registrar nuevo" }
                    </CustomButton>
                </div>
            </form>
        </CustomModal>
    );
};