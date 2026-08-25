import { DownloadIcon } from "@global/icons/DownloadIcon";
import { cn } from "@global/utils/mergeClasses";
import { BoxDropzone } from "@ui/BoxDropzone/ui/BoxDropzone";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalAsambleaMasivo } from "./useModalAsambleaMasivo";
import { TableTimeLine } from "modules/accounting/modules/upload-tir/components/TableTimeLine";
import { AsambleaCargaTable } from "./AsambleaCargaTable";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { DocumentUploadIcon } from "@global/icons";
import { ExcelIcon } from "@global/icons/ExcelIcon";
import { ExcelOutlineIcon } from "@global/icons/ExcelOutlineIcon";


interface IModalAsambleaMasivo {
    isOpen: boolean;
    onClose: () => void;
}

export const ModalAsambleaMasivo = ({
    isOpen,
    onClose,
}: IModalAsambleaMasivo) => {

    const { handleUploadCarga, isPendingUpload, isSuccess, listCargaMasivaPagnbl,
        setUrlParamsTable,
        urlSearchPagParams,
        onConfirmAction,
        modalMethods,
        handleDownloadTemplate
    } = useModalAsambleaMasivo();

    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}
            width='1000px'
        >
            <div
                className='px-4 py-4'>

                <div className="flex justify-center gap-3 mb-[20px]">
                    <h3 className="font-semibold text-[20px] text-blue-400 lg:text-[32px]">
                        Carga Asambleas Masivo
                    </h3>
                </div>

                <div className="grid grid-cols-1 place-items-center">
                    <div className="max-w-[500px] w-full">
                        <BoxDropzone variant="primary" maxFiles={1} typeFile="xlsx">
                            {({ files, isPending, handleClose }) => (
                                <div className="flex gap-4">
                                    <button
                                        className={cn('btn-blue-base p-4 text-sm w-4/5 h-11', "mt-8")}
                                        disabled={isPending || isPendingUpload}
                                        onClick={() => {
                                            handleUploadCarga(files[0]);
                                            handleClose();
                                        }}
                                    >
                                        Cargar
                                    </button>

                                    <button
                                        className='btn-white-green h-full p-4 mt-8 gap-x-2'
                                        onClick={() => handleDownloadTemplate()}
                                    >
                                        <ExcelOutlineIcon className='text-base' />
                                        Formato
                                    </button>
                                </div>

                            )}
                        </BoxDropzone>
                    </div>

                    {isSuccess ? (
                        <div className="mt-[25px]">
                            <AsambleaCargaTable dataCarga={listCargaMasivaPagnbl.data.content} />
                            <div className="mb-3 flex justify-between w-full">
                                <TotalElementSelect
                                    totalElement={listCargaMasivaPagnbl.data.totalElements}
                                    setUrlParams={setUrlParamsTable}
                                    size={urlSearchPagParams.size}
                                    lastOpntion={listCargaMasivaPagnbl.data.totalElements}
                                />

                                <PaginationTable
                                    totalPages={listCargaMasivaPagnbl.data.totalPages}
                                    setUrlParams={setUrlParamsTable}
                                    pageParams={urlSearchPagParams.page}
                                />
                            </div>

                            <div
                                className={`grid grid-cols-1 gap-y-[10px] gap-x-5 mt-[10px] sm:grid-cols-2`}
                            >
                                <button
                                    className={cn('btn-blue-base p-4 text-sm w-full mt-8')}
                                    onClick={onClose}
                                >
                                    Cancelar
                                </button>
                                <button
                                    className={cn('btn-success p-4 text-sm w-full mt-8')}
                                    onClick={modalMethods.openModal}
                                >
                                    Guardar
                                </button>
                            </div>
                        </div>
                    ) : null
                    }
                </div>

            </div>

            <CustomModalConfirmation
                onClose={modalMethods.closeModal}
                open={modalMethods.open}
                onConfirm={onConfirmAction}
                title='Confirmar Carga Masiva'
                content='¿Está seguro que desea realizar el registro masivo de asambleas? Se borrará todo lo configurado anteriormente antes de cargar la información del excel.'
                question=''
            />

        </CustomModal>
    );
};
