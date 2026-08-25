import { CloseTransparentIcon } from "@global/icons"
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon"
import { HandDenegateIcon } from "@global/icons/HandDenegateIcon"
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton"

interface Props {
    closeModal: () => void;
    openModalReject: () => void;
    aproveAction: () => void;
}

export const SignedDocActionButtons = ({ closeModal, openModalReject, aproveAction }: Props) => {
    return (
        <div className='flex flex-row gap-x-8 pb-4'>
            <CustomButton
                className="flex flex-row gap-x-2 items-center !border-[#6da423] !text-[#6da423] hover:!bg-[#ffffef]"
                type="button" variant="outline"
                onClick={aproveAction}
            >
                <span>
                    <CheckAproveIcon fill="#6da423" />
                </span>
                Aprobar
            </CustomButton>
            <CustomButton
                variant="outline"
                className="flex flex-row gap-x-2 items-center !border-red-600 !text-red-600 hover:!bg-red-50"
                type="button"
                onClick={openModalReject}
            >
                <HandDenegateIcon fill="#dc2626" />
                Rechazar
            </CustomButton>
             <CustomButton
                variant="outline"
                className="flex flex-row gap-x-2 items-center !border-[#293c7c] !text-[#293c7c] hover:!bg-blue-50"
                type="button"
                onClick={closeModal}
            >
                <CloseTransparentIcon fill="#293c7c" />
                Cerrar
            </CustomButton>
        </div>
    )
}
