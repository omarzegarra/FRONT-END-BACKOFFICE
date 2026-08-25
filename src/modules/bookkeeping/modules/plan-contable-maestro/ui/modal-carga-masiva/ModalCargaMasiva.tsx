import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalCargaMasiva } from "./useModalCargaMasiva";
import { BoxDropzone } from "@ui/BoxDropzone/ui/BoxDropzone";
import { cn } from "@global/utils/mergeClasses";
import { ExcelOutlineIcon } from "@global/icons/ExcelOutlineIcon";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { DownloadIcon } from "@global/icons/DownloadIcon";
import { DownloadArrowIcon } from "@global/icons";

interface IModalCargaMasiva {
    isOpen: boolean;
    onClose: () => void;
}

export const ModalCargaMasiva = ({
    isOpen,
    onClose
}: IModalCargaMasiva) => {

    const {
        resultItems,
        validItems,
        invalidItems,
        hasValidated,
        isValidating,
        isSaving,
        confirmModal,
        handleValidar,
        handleConfirmarCarga,
        handleDownloadTemplate,
        handleReset,
        handleIniciarCarga,
        canStartCarga
    } = useModalCargaMasiva();

    const handleClose = () => {
        handleReset();
        onClose();
    };

    return (
        <CustomModal
            onClose={handleClose}
            open={isOpen}
            width="900px"
        >
            <div className="px-4 py-4">
                <div className="flex justify-center mb-6">
                    <h3 className="font-semibold text-[20px] text-blue-400 lg:text-[28px]">
                        Carga Masiva - Plan Contable Maestro
                    </h3>
                </div>

                <div className="grid grid-cols-1 place-items-center">
                    <div className="max-w-[520px] w-full">
                        <BoxDropzone
                            variant="primary"
                            maxFiles={1}
                            typeFile="xlsx"
                        >
                            {({ files, isPending, handleClose: handleDropzoneClose }) => (
                                // <div className="flex gap-4 mt-8">
                                //     <button
                                //         className={ cn("btn-blue-base p-4 text-sm w-4/5 h-11") }
                                //         disabled={ isPending || isValidating || files.length === 0 }
                                //         onClick={ () => {
                                //             handleValidar(files[0]);
                                //             handleDropzoneClose();
                                //         } }
                                //     >
                                //         { isValidating? "Validando...": "Validar" }
                                //     </button>

                                //     <button
                                //         className="btn-white-green h-11 p-4 gap-x-2"
                                //         type="button"
                                //         onClick={ handleDownloadTemplate }
                                //     >
                                //         <ExcelOutlineIcon className="text.base"/>
                                //         Formato
                                //     </button>
                                // </div>
                                <div className="flex gap-4 mt-8">
                                    <button
                                        className="btn-white-blue h-11 p-4 gap-x-2 w-1/2"
                                        type="button"
                                        onClick={handleDownloadTemplate}
                                    >
                                        Descargar Formato
                                        <DownloadArrowIcon className="text-base" />
                                    </button>

                                    <button
                                        className={cn("btn-blue-base p-4 text-sm w-1/2 h-11")}
                                        disabled={isPending || isValidating || files.length === 0}
                                        onClick={() => {
                                        handleValidar(files[0]);
                                        handleDropzoneClose();
                                        }}
                                    >
                                        {isValidating ? "Validando..." : "Validar"}
                                    </button>
                                </div>
                            )}
                        </BoxDropzone>
                    </div>

                    { hasValidated && (
                        <div className="mt-6 w-full">
                            <div className="flex gap-4 mb-4 justify-center">
                                <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-black">
                                    Válidos: { validItems.length }
                                </span>
                                <span className="px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-white">
                                    Con error: { invalidItems.length }
                                </span>
                            </div>

                            <div className="overflow-auto max-h-64 border rounded-lg">
                                <table className="min-w-full text-sm">
                                    <thead className="bg-gray-50 sticky top-0 text-black">
                                        <tr>
                                            <th className="px-3 py-2 text-left font-semibold text-black">
                                                Fila
                                            </th>
                                            <th className="px-3 py-2 text-left font-semibold text-black">
                                                Código
                                            </th>
                                            <th className="px-3 py-2 text-left font-semibold text-black">
                                                Nombre
                                            </th>
                                            <th className="px-3 py-2 text-left font-semibold text-black">
                                                Tipo
                                            </th>
                                            <th className="px-3 py-2 text-left font-semibold text-black">
                                                Estado
                                            </th>
                                            <th className="px-3 py-2 text-left font-semibold text-black">
                                                Mensaje
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        { invalidItems.map((item, idx) => (
                                            <tr
                                                key={idx}
                                                className={ cn(
                                                    "border-t",
                                                    item.esValido? "bg-white": "bg-red-50"
                                                ) }
                                            >
                                                <td className="px-3 py-2 text-black">
                                                    { item.fila }
                                                </td>
                                                <td className="px-3 py-2 text-black">
                                                    { item.codigoCuenta }
                                                </td>
                                                <td className="px-3 py-2 text-black">
                                                    { item.nombreCuenta }
                                                </td>
                                                <td className="px-3 py-2 text-black">
                                                    { item.tipoCuenta }
                                                </td>
                                                <td className="px-3 py-2">
                                                    <span
                                                        className={ cn(
                                                            "px-2 py-0.5 rounded-full text.xs font-medium",
                                                            item.esValido? "bg-green-100 text-black": "bg-red-100 text-white"
                                                        ) }
                                                    >
                                                        { item.esValido? "Válido": "Error" }
                                                    </span>
                                                </td>
                                                <td className="px-3 py-2 text-black">
                                                    { item.mensaje }
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="grid grid-cols-2 gap-4 mt-6">
                                <button 
                                    className="btn-blue-base p-4 text-sm w-full"
                                    onClick={handleClose}
                                >
                                    Cancelar
                                </button>
                                <button
                                    className="btn-success p-4 text-sm w-full"
                                    onClick={handleIniciarCarga}
                                    disabled={!canStartCarga || isSaving}
                                >
                                    {isSaving ? "Procesando..." : "Iniciar Carga Masiva"}
                                </button>
                            </div>
                        </div>
                    ) }
                </div>
            </div>

            <CustomModalConfirmation
                onClose={ confirmModal.closeModal }
                open={ confirmModal.open }
                onConfirm={ handleConfirmarCarga }
                title="Confirmar Carga Masiva"
                content={`¿Está seguro que desea realizar la carga masiva? Se registrarán ${ validItems.length } cuenta(s) en el Plan Contable Maestro.`}
                question=""
            />

        </CustomModal>
    );
};