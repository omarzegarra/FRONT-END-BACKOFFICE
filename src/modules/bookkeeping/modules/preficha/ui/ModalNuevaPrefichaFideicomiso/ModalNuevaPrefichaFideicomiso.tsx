import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalNuevaPrefichaFideicomiso } from "./useModalNuevaPrefichaFideicomiso";
import { ORDEN_VALIDADOR } from "../../const/orden-validador.const";
import { SearchField } from "../SearchField/SearchField";

interface IModalNuevaPrefichaFideicomisoProps {
    onClose?: () => void;
    open?: boolean;
    assetToEdit?: any;
}

export const ModalNuevaPrefichaFideicomiso = ({
    open,
    onClose,
    assetToEdit
}: IModalNuevaPrefichaFideicomisoProps) => {
    const {
        control,
        handleSubmit,
        isValid,
        // Fideicomiso
        searchFideicomiso,
        filteredFideicomiso,
        fideicomisoList,
        handleSearchFideicomiso,
        isFetchingFideicomiso,
        // Paises Nacionalidad
        searchPaisesNacionalidad,
        filteredPaisesNacionalidad,
        paisesNacionalidadList,
        handleSearchPaisesNacionalidad,
        isFetchingPaisesNacionalidad,
        // Paises Domicilio
        searchPaisesDomicilio,
        filteredPaisesDomicilio,
        paisesDomicilioList,
        handleSearchPaisesDomicilio,
        isFetchingPaisesDomicilio,
        selectedPaisDomicilioId,
        setSelectedPaisDomicilioId,
        // Departamento
        searchDepartamento,
        filteredDepartamento,
        departamentoList,
        handleSearchDepartamento,
        isFetchingDepartamento,
        selectedDepartamentoId,
        setSelectedDepartamentoId,
        // Provincia
        searchProvincia,
        filteredProvincia,
        provinciaList,
        handleSearchProvincia,
        isFetchingProvincia,
        selectedProvinciaId,
        setSelectedProvinciaId,
        // Distrito
        searchDistrito,
        filteredDistrito,
        distritoList,
        handleSearchDistrito,
        isFetchingDistrito,
        selectedDistritoId,
        setSelectedDistritoId,
        // Rol
        searchRol,
        filteredRol,
        rolList,
        handleSearchRol,
        isFetchingRol,

        isPeru,
        errors,

        handleBuscarPersonaReniec,
        isFetchingReniec,
        isReniecFieldsLocked,
        isSubmitting
    } = useModalNuevaPrefichaFideicomiso(onClose, assetToEdit, open);

    return (
        <CustomModal
            width="900px"
            open={open}
            onClose={onClose}
        >
            <form
                className='flex flex-col gap-4'
				onSubmit={handleSubmit}
            >
                <h3 className="font-medium text-xl text-blue-400 lg:text-3xl">
                    { assetToEdit? "Editar Datos del Pre cliente": "Datos del Partícipe" }
                </h3>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <CustomInput                                                                                                                                                                                                                                                           
                        name='documentoNumero'                                                                                                                                                                                                                                             
                        hasValidation                                                                                                                                                                                                                                                      
                        label='Número de Documento'                                                                                                                                                                                                                                        
                        variant='secondary'
                        control={control}                                                                                                                                                                                                                                                  
                        width='100%'                                                                                                                                                                                                                                                       
                        placeholder='Número de Documento'                                                                                                                                                                                                                                  
                        errorMessage={errors.documentoNumero?.message}
                        onBlur={handleBuscarPersonaReniec}
                        isLoading={isFetchingReniec}
                    />      
                    <CustomInput
                        name='apellidoPaterno'
                        hasValidation
                        label='Apellido Paterno'
                        variant='secondary'
                        control={control}
                        width='100%'
                        placeholder='Apellido Paterno'
                        errorMessage={errors.apellidoPaterno?.message}
                        disabled={isReniecFieldsLocked}
                    />
                    <CustomInput
                        name='apellidoMaterno'
                        hasValidation
                        label='Apellido Materno'
                        variant='secondary'
                        control={control}
                        width='100%'
                        placeholder='Apellido Materno'
                        errorMessage={errors.apellidoMaterno?.message}
                        disabled={isReniecFieldsLocked}
                    />
                    <CustomInput
                        name='nombre'
                        hasValidation
                        label='Nombres'
                        variant='secondary'
                        control={control}
                        width='100%'
                        placeholder='Nombres'
                        errorMessage={errors.nombre?.message}
                        disabled={isReniecFieldsLocked}
                    />
                    <CustomInput
                        name='telefono'
                        hasValidation
                        label='Teléfono'
                        variant='secondary'
                        control={control}
                        width='100%'
                        placeholder='Télefono'
                    />
                    <CustomInput
                        name='celular'
                        hasValidation
                        label='Celular'
                        variant='secondary'
                        control={control}
                        width='100%'
                        placeholder='Celular'
                        errorMessage={errors.celular?.message}
                    />
                    <CustomInput
                        name='email'
                        hasValidation
                        label='Email'
                        variant='secondary'
                        control={control}
                        width='100%'
                        placeholder='Email'
                        errorMessage={errors.email?.message}
                    />
                    <SearchField label="País de Nacionalidad">
                        <CustomSearchInput
                            name="paisNacionalidad"
                            control={control}
                            width="100%"
                            options={searchPaisesNacionalidad.length >= 2 ? filteredPaisesNacionalidad : paisesNacionalidadList}
                            onSearch={handleSearchPaisesNacionalidad}
                            onOptionSelect={(option) => {
                                if (option?.value) {
                                    // setSearchPaises(option.value);
                                }
                            }}
                            loading={isFetchingPaisesNacionalidad}
                            placeholder="Pais de nacionalidad"
                        />
                    </SearchField>
                    <SearchField label="País de Domicilio">
                        <CustomSearchInput
                            name="paisDomicilio"
                            control={control}
                            width="100%"
                            options={searchPaisesDomicilio.length >= 2 ? filteredPaisesDomicilio : paisesDomicilioList}
                            onSearch={handleSearchPaisesDomicilio}
                            onOptionSelect={(option) => {
                                if (option?.value === "PE") {
                                    setSelectedPaisDomicilioId("64");
                                } else {
                                    setSelectedPaisDomicilioId("");
                                }
                            }}
                            loading={isFetchingPaisesDomicilio}
                            placeholder="Pais domicilio"
                        />
                    </SearchField>
                    <SearchField label="Departamento">
                        <CustomSearchInput
                            name="departamento"
                            control={control}
                            width="100%"
                            options={searchDepartamento.length >= 2 ? filteredDepartamento : departamentoList}
                            onSearch={handleSearchDepartamento}
                            onOptionSelect={(option) => {
                                if (option?.value) {
                                    setSelectedDepartamentoId(option.value);
                                }
                            }}
                            loading={isFetchingDepartamento}
                            disabled={!isPeru}
                            placeholder="Departamento"
                        />
                    </SearchField>
                    <SearchField label="Provincia">
                        <CustomSearchInput
                            name="provincia"
                            control={control}
                            width="100%"
                            options={searchProvincia.length >= 2 ? filteredProvincia : provinciaList}
                            onSearch={handleSearchProvincia}
                            onOptionSelect={(option) => {
                                if (option?.value) {
                                    setSelectedProvinciaId(option.value);
                                }
                            }}
                            loading={isFetchingProvincia}
                            disabled={!isPeru}
                            placeholder="Provincia"
                        />
                    </SearchField>
                    <SearchField label="Distrito">
                        <CustomSearchInput
                            name="distrito"
                            control={control}
                            width="100%"
                            options={searchDistrito.length >= 2 ? filteredDistrito : distritoList}
                            onSearch={handleSearchDistrito}
                            onOptionSelect={(option) => {
                                if (option?.value) {
                                    setSelectedDistritoId(option.value);
                                }
                            }}
                            loading={isFetchingDistrito}
                            disabled={!isPeru}
                            placeholder="Distrito"
                        />
                    </SearchField>
                    
                    <CustomInput
                        name='direccion'
                        hasValidation
                        label='Dirección del Domicilio'
                        variant='secondary'
                        control={control}
                        width='100%'
                        placeholder='Dirección del Domicilio'
                        errorMessage={errors.direccion?.message}
                    />
                </div>

                <div className="grid grid-cols-1 gap-4">
                    <SearchField label="Fideicomiso">
                        <CustomSearchInput
                            name="fideicomiso"
                            control={control}
                            width="100%"
                            options={searchFideicomiso.length >= 2 ? filteredFideicomiso : fideicomisoList}
                            onSearch={handleSearchFideicomiso}
                            onOptionSelect={(option) => {
                                if (option?.value) {
                                    // setSearchFideicomiso(option.value);
                                }
                            }}
                            loading={isFetchingFideicomiso}
                            placeholder="Fideicomiso"
                        />
                    </SearchField>
                    
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <CustomSelectForms
                        name="ordenValidador"
                        label="Orden Validador"
                        control={control}
                        options={ORDEN_VALIDADOR}
                        width="100%"
                        variant="secondary"
                    />
                    <SearchField label="Rol">
                        <CustomSearchInput
                            name="rol"
                            control={control}
                            width="100%"
                            options={searchRol.length >= 2 ? filteredRol : rolList}
                            onSearch={handleSearchRol}
                            onOptionSelect={(option) => {
                                if (option?.value) {
                                    // setSelectedRolId(option.value);
                                }
                            }}
                            loading={isFetchingRol}
                            placeholder="Rol"
                        />
                    </SearchField>
                </div>
                <div className='grid grid-cols-1 gap-y-2 lg:gap-x-6 lg:grid-cols-2'>
                    <CustomButton
                        variant='outline'
                        onClick={onClose}>
                        Cancelar
                    </CustomButton>
                    <CustomButton
                        type='submit'
                        disabled={!isValid || isSubmitting}>
                        {assetToEdit ? "Guardar cambios" : "Registrar"}
                    </CustomButton>
                </div>
            </form>

        </CustomModal>
    )
}