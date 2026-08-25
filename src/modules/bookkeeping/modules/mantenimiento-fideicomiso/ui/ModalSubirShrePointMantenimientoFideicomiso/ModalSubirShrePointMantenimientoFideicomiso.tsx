import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalSubirSherPointMantenimientoFideicomiso } from "./useModalSubirShrePointMantenimientoFideicomiso";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { SimpleDropzone } from "@ui/BoxDropzone/ui/SimpleDropzone";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { TIPO_ARCHIVO } from "../../const/mantenimiento-fideicomiso.const";
import { SearchField } from "modules/bookkeeping/modules/preficha/ui/SearchField/SearchField";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";

interface IModalSubirSherPointMantenimientoFideicomisoProps {
    onClose?: () => void;
    open?: boolean;
    companyCode?: number;
}

export const ModalSubirSherPointMantenimientoFideicomiso = ({
    open, onClose, companyCode
}: IModalSubirSherPointMantenimientoFideicomisoProps) => {

    const {
        handleSubmit,
        control,
        setSelectedFiles,
        selectedFiles,
        isValid,
        isSubmitting,

        searchTipoDocumento,
        filteredTipoDocumento,
        tipoDocumentoList,
        handleSearchTipoDocumento,
        isFetchingTipoDocumento
    } = useModalSubirSherPointMantenimientoFideicomiso(onClose, companyCode, open);

    return (
        <CustomModal
            width="1200px"
            open={open}
            onClose={onClose}
        >
            <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-medium text-xl text-blue-400 lg:text-3xl">
                    Subir Archivos Fideicomiso
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* <CustomSelectForms
                        name="tipoArchivo"
                        label="Tipo de Arrchivo"
                        control={control}
                        options={TIPO_ARCHIVO}
                        width="100%"
                        variant="secondary"
                    /> */}
                    <SearchField label="Tipo de Arrchivo">
                        <CustomSearchInput
                            name="tipoArchivo"
                            control={control}
                            width="100%"
                            options={searchTipoDocumento.length >= 2 ? filteredTipoDocumento : tipoDocumentoList}
                            onSearch={handleSearchTipoDocumento}
                            loading={isFetchingTipoDocumento}
                            placeholder="Tipo Documento"
                        />
                    </SearchField>
                    <CustomInput
                        name='descripcion'
                        hasValidation
                        label='Descrición'
                        variant='secondary'
                        control={control}
                        width='100%'
                        placeholder='Digite la descripción'
                    />
                </div>
                <div className="grid grid-cols-1 gap-4">
                    <SimpleDropzone
                        onClose={onClose}
                        onFileSelect={(files) => setSelectedFiles(files)}
                        maxFiles={5}
                        typeFile="pdf"
                        defaultValue={selectedFiles ?? []}
                    />
                    
                </div>

                <div className="flex justify-end gap-4">
                    <CustomButton
                        variant="outline"
                        onClick={onClose}
                        className="min-w-[150px]"
                    >
                        Cancelar
                    </CustomButton>
                    <CustomButton
                        type="submit"
                        disabled={!isValid || isSubmitting}
                        className="min-w-[150px]"
                    >
                        {isSubmitting ? "Subiendo..." : "Subir"}
                    </CustomButton>
                </div>

            </form>

        </CustomModal>
    )

}