import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { useFilterBoxContratosComisiones } from "./useFilterBoxContratosComisiones";
import { ModalNuevoContrato } from "../modal-nuevo-contrato/ModalNuevoContrato";

export const FilterBoxContratosComisiones = () => {

    const {
        nuevoContratoModal,
        handleSubmit,
        control,
        searchClientes,
        filteredCliente,
        clientesList,
        handleSearchCliente,
        isFetchingClientes,
        searchPatrimonio,
        filteredPatrimonio,
        patrimonioList,
        handleSearchPatrimonio,
        isFetchingPatrimonios,
        estado,
        handleClean
    } = useFilterBoxContratosComisiones();

    return (
        <div className="bg-white w-full">

            <ModalNuevoContrato
                isOpen={ nuevoContratoModal.open }
                onClose={ nuevoContratoModal.closeModal }
            />

            <form onSubmit={ handleSubmit } className="px-4 py-6">
                <div className="grid grid-cols-12 gap-4 items-start">
                    <div className="col-span-12 lg:col-span-3">
                        <CustomSearchInput
                            name={ 'cliente' }
                            label="Cliente"
                            control={ control }
                            width="100%"
                            options={ searchClientes.length >= 2? filteredCliente: clientesList }
                            onSearch={ handleSearchCliente }
                            loading={ isFetchingClientes }
                            placeholder="Digite el nombre del cliente"
                            variant="secondary"
                        />
                    </div>

                    <div className="col-span-12 lg:col-span-3">
                        <CustomSearchInput 
                            name={ 'patrimonio' }
                            label="Patrimonio"
                            control={ control }
                            width="100%"
                            options={ searchPatrimonio.length >= 2? filteredPatrimonio: patrimonioList }
                            onSearch={ handleSearchPatrimonio }
                            loading={ isFetchingPatrimonios }
                            placeholder="Digite nombre del patrimonio"
                            variant="secondary"
                        />
                    </div>

                    <div className="col-span-12 lg:col-span-2">
                        <CustomSelectForms
                            name={ 'estado' }
                            label="Estado"
                            control={ control }
                            options={ estado }
                            width="100%"
                            variant="secondary"
                        />
                    </div>

                    <div className="col-span-12 lg:col-span-4 flex gap-4 pt-6">
                        <button 
                            className="w-full h-12 btn-white-blue" 
                            type="button" 
                            onClick={ handleClean }
                        >
                            Limpiar
                        </button>
                        <button 
                            className="w-full h-12 btn-blue" 
                            type="submit"
                        >
                            <span className="block">
                                Buscar
                            </span>
                        </button>
                        <button 
                            className="w-full h-12 btn-blue" 
                            type="button" 
                            onClick={ nuevoContratoModal.openModal }
                        >
                            <span className="block">
                                Nuevo
                            </span>
                        </button>
                    </div>
                </div>

            </form>
        </div>
    );

};