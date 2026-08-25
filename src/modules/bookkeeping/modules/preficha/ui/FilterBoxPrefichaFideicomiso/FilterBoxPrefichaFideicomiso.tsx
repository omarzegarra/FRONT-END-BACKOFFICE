import { SearchIcon } from "@global/icons";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { ESTADO_PREFICHA } from "../../const/estado-preficha.const";
import { useFilterBoxPrefichaFideicomiso } from "./useFilterBoxPrefichaFideicomiso";
import { ModalNuevaPrefichaFideicomiso } from "../ModalNuevaPrefichaFideicomiso/ModalNuevaPrefichaFideicomiso";

export const FilterBoxPrefichaFideicomiso = () => {
    const {
        control,
        handleSubmit,
        handleClean,
        handleNuevo,
        modalNuevaPrefichaFideicomiso
    } = useFilterBoxPrefichaFideicomiso();

    return (
        <div className="bg-white w-full">

            <ModalNuevaPrefichaFideicomiso
                open={modalNuevaPrefichaFideicomiso.open}
                onClose={modalNuevaPrefichaFideicomiso.closeModal}
            />

            <form
                onSubmit={handleSubmit}
                className="w-full px-4 py-6 flex flex-col md:flex-row items-end gap-4 rounded-b-xl"
            >
                <div className="w-full md:flex-1 min-w-0">
                    <CustomInput
                        name='numDocumento'
                        label='N° Documento'
                        control={control}
                        width='100%'
                        placeholder='Ejm: 00000000'
                        type='number'
                    />
                </div>
                <div className="w-full md:flex-1 min-w-0">
                    <CustomInput
                        name='nombre'
                        label='Nombre o Razón Social'
                        control={control}
                        width='100%'
                        placeholder='Ejm: xxxxxxx'
                    />
                </div>
                <div className="w-full md:w-[250px]">
                    <CustomSelectForms
                        name="estado"
                        label="Seleccione un estado"
                        control={control}
                        options={ESTADO_PREFICHA}
                        width="100%"
                        variant="secondary"
                    />
                </div>
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <button
                        className="w-full lg:w-[200px] h-12 btn-blue"
                        type="submit"
                    >
                        <SearchIcon className="text-white text-[17px]" />
                        <span>BUSCAR</span>
                    </button>

                    <button
                        className="w-full lg:w-[200px] h-12 btn-white-blue"
                        type="button"
                        onClick={handleNuevo}
                    >
                        Nuevo - V
                    </button>
                    <button
                        className="w-full lg:w-[200px] h-12 btn-white-blue"
                        type="button"
                        onClick={handleClean}
                    >
                        Limpiar
                    </button>
                </div>
            </form>
        </div>
    )
}