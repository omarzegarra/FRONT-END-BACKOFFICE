import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalSignedCP } from "./useModalSignedCP";
import { BoxDropzone } from "@ui/BoxDropzone/ui/BoxDropzone";
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation";
import { cn } from "@global/utils/mergeClasses";


interface IModalUploadSignedCP {
    isOpen: boolean;
    onClose: () => void;
}

export const ModalUploadSignedCP = ({
    isOpen,
    onClose,
}: IModalUploadSignedCP) => {

    const { 
        handleSignedCPUpload,
        isPendingUpload,
        modalMethods,
        onConfirmAction
    } = useModalSignedCP();

    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}
            width='700px'
        >
            <div className='px-4 py-4'>

                <div className="flex justify-center gap-3 mb-[20px]">
                    <h3 className="font-semibold text-[20px] text-blue-400 lg:text-[32px]">
                        Subir Carta Poder Firmada
                    </h3>
                </div>

                <div className="grid grid-cols-1 place-items-center">
                    <div className="max-w-[500px] w-full">
                        <BoxDropzone variant="primary" maxFiles={1} typeFile="pdf">
                            {({ files, isPending, handleClose }) => (
                                <div className="flex gap-4">
                                    <button
                                        className={cn('btn-blue-base p-4 text-sm w-full h-11', "mt-8")}
                                        disabled={isPending || isPendingUpload}
                                        onClick={() => {
                                            handleSignedCPUpload(files[0]);
                                            handleClose();
                                        }}
                                    >
                                        Cargar
                                    </button>
                                </div>
                            )}
                        </BoxDropzone>
                    </div>
                </div>

            </div>

            <CustomModalConfirmation
                onClose={modalMethods.closeModal}
                open={modalMethods.open}
                onConfirm={onConfirmAction}
                title='Confirmar Carta Poder'
                content='¿Está seguro que desea subir la Carta Poder firmada en físico?'
                question=''
            />

        </CustomModal>
    );
};
