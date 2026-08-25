import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalCargaMasivaAmarres } from "./useModalCargaMasivaAmarres";
import { BoxDropzone } from "@ui/BoxDropzone/ui/BoxDropzone";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { cn } from "@global/utils/mergeClasses";

interface Props { isOpen: boolean; onClose: () => void; }

export const ModalCargaMasivaAmarres = ({ isOpen, onClose }: Props) => {
    const {
        validItems, invalidItems, hasValidated,
        isValidating, isSaving, confirmModal, canStartCarga,
        handleValidar, handleIniciarCarga, handleConfirmarCarga, handleReset,
    } = useModalCargaMasivaAmarres();

    const handleClose = () => { handleReset(); onClose(); };

    return (
        <CustomModal open={isOpen} onClose={handleClose} width="900px">
            <div className="px-4 py-4">
                <div className="flex justify-center mb-6">
                    <h3 className="font-semibold text-[20px] text-blue-400 lg:text-[28px]">
                        Carga Masiva - Amarres Contables
                    </h3>
                </div>

                <div className="grid grid-cols-1 place-items-center">
                    <div className="max-w-[520px] w-full">
                        <BoxDropzone variant="primary" maxFiles={1} typeFile="xlsx">
                            {({ files, isPending, handleClose: closeDropzone }) => (
                                <div className="flex gap-4 mt-8">
                                    <button
                                        className={cn("btn-blue-base p-4 text-sm w-full h-11")}
                                        disabled={isPending || isValidating || files.length === 0}
                                        onClick={() => {
                                            handleValidar(files[0]);
                                            closeDropzone();
                                        }}
                                    >
                                        {isValidating ? 'Validando...' : 'Validar'}
                                    </button>
                                </div>
                            )}
                        </BoxDropzone>
                    </div>

                    {hasValidated && (
                        <div className="mt-6 w-full">
                            <div className="flex gap-4 mb-4 justify-center">
                                <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-black">
                                    Válidos: {validItems.length}
                                </span>
                                <span className="px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-white">
                                    Con error: {invalidItems.length}
                                </span>
                            </div>

                            {invalidItems.length > 0 && (
                                <div className="overflow-auto max-h-64 border rounded-lg">
                                    <table className="min-w-full text-sm">
                                        <thead className="bg-gray-50 sticky top-0 text-black">
                                            <tr>
                                                <th className="px-3 py-2 text-left font-semibold">Fila</th>
                                                <th className="px-3 py-2 text-left font-semibold">Cuenta PGE</th>
                                                <th className="px-3 py-2 text-left font-semibold">Rubro 6</th>
                                                <th className="px-3 py-2 text-left font-semibold">Rubro 7</th>
                                                <th className="px-3 py-2 text-left font-semibold">Estado</th>
                                                <th className="px-3 py-2 text-left font-semibold">Mensaje</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {invalidItems.map((item, idx) => (
                                                <tr key={idx} className="bg-red-50 border-t">
                                                    <td className="px-3 py-2 text-black">{item.fila}</td>
                                                    <td className="px-3 py-2 text-black">{item.ctactb}</td>
                                                    <td className="px-3 py-2 text-black">{item.ctaama ?? '-'}</td>
                                                    <td className="px-3 py-2 text-black">{item.ctarel ?? '-'}</td>
                                                    <td className="px-3 py-2">
                                                        <span className={cn(
                                                            "px-2 py-0.5 rounded-full text-xs font-medium",
                                                            item.estado === 'OMITIDO'
                                                                ? 'bg-yellow-100 text-yellow-800'
                                                                : 'bg-red-100 text-red-800'
                                                        )}>
                                                            {item.estado === 'OMITIDO' ? 'Omitido' : 'Error'}
                                                        </span>
                                                    </td>
                                                    <td className="px-3 py-2 text-black">{item.mensaje}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-4 mt-6">
                                <button className="btn-blue-base p-4 text-sm w-full" onClick={handleClose}>
                                    Cancelar
                                </button>
                                <button
                                    className="btn-success p-4 text-sm w-full"
                                    onClick={handleIniciarCarga}
                                    disabled={!canStartCarga || isSaving}
                                >
                                    {isSaving ? 'Procesando...' : 'Iniciar Carga Masiva'}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <CustomModalConfirmation
                open={confirmModal.open}
                onClose={confirmModal.closeModal}
                onConfirm={handleConfirmarCarga}
                title="Confirmar Carga Masiva"
                content={`¿Confirma la carga de ${validItems.length} amarre(s)?`}
                question=""
            />
        </CustomModal>
    );
};