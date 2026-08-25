import { cn } from "@global/utils/mergeClasses";
import { BoxDropzone } from "@ui/BoxDropzone/ui/BoxDropzone";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useUploadSignedContract } from "../../hooks/useUploadSignedContract";

interface IProps {
    isOpen: boolean;
    onClose: () => void;
    contractId: number
}

export const ModalUploadSignedContract = ({
    isOpen,
    onClose,
    contractId
}: IProps) => {

    const { uploadSignedContractAsync } = useUploadSignedContract()

    const handleUploadCarga = async (file: File) => {
            const formData = {
                contractId,
                file: file
            }

            await uploadSignedContractAsync(formData);
            onClose()
    }

    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}
            width='600px'
        >
            <div
                className='px-4 py-4'>

                <div className="flex justify-center gap-3 mb-[20px]">
                    <h3 className="font-semibold text-[20px] text-blue-400 lg:text-[32px]">
                        Carga Contrato Firmado
                    </h3>
                </div>

                <div className="grid grid-cols-1 place-items-center">
                    <div className="max-w-[500px] w-full">
                        <BoxDropzone 
                            variant="primary" 
                            maxFiles={1} 
                            typeFile="pdf">
                            {({ files, isPending, handleClose }) => (
                                    <button
                                        className={cn('btn-blue-base p-4 text-sm w-full h-11', "mt-8")}
                                        disabled={isPending /*|| isPendingUpload*/}
                                        onClick={() => {
                                            handleUploadCarga(files[0]);
                                            handleClose();
                                        }}
                                    >
                                        Cargar
                                    </button>

                            )}
                        </BoxDropzone>
                    </div>

                </div>

            </div>

        </CustomModal>
    );
};
