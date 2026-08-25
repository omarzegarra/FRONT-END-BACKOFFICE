import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalSubirArchivoMantenimientoFideicomiso } from "./useModalSubirArchivoMantenimientoFideicomiso";
import { SimpleDropzone } from "@ui/BoxDropzone/ui/SimpleDropzone";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";

interface IModalSubirArchivoMantenimientoFideicomisoProps {
    onClose?: () => void;
    open?: boolean;
    companyCode?: number;
}

export const ModalSubirArchivoMantenimientoFideicomiso = ({
    open, onClose, companyCode
}: IModalSubirArchivoMantenimientoFideicomisoProps) => {

    const {
        handleSubmit,
        setSelectedFiles,
        selectedFiles,
        isValid,
        isSubmitting,
        addFiles,
        removeFile,
        canSubmit
    } = useModalSubirArchivoMantenimientoFideicomiso(onClose, companyCode, open); 

    return (
        <CustomModal
            width="900px"
            open={open}
            onClose={onClose}
        >
            <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-medium text-xl text-blue-400 lg:text-3xl">
                    Subir Archivos
                </h3>
                <div className="grid grid-cols-1 gap-4">
                    <SimpleDropzone
                        onFileSelect={(files) => setSelectedFiles(files)}
                        maxFiles={5}
                        typeFile="pdf"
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
                        disabled={!canSubmit}
                        className="min-w-[150px]"
                    >
                        {isSubmitting ? "Subiendo..." : "Subir"}
                    </CustomButton>
                </div>
            </form>
        </CustomModal>
    )

}