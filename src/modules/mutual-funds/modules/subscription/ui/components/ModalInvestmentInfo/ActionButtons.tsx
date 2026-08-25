import { CheckAproveIcon } from "@global/icons/CheckAproveIcon"
import { HandDenegateIcon } from "@global/icons/HandDenegateIcon"
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton"
import { useConfirmAproveTreasury } from "./useConfirmAproveTreasury"

interface Props {
    openReturnInvestmentModal: () => void;
    closeModalInvestmentInfo: () => void;
}

export const ActionButtons = ({ openReturnInvestmentModal, closeModalInvestmentInfo }: Props) => {
    const { handleConfirmAproveTreasury } = useConfirmAproveTreasury(closeModalInvestmentInfo);

    return (
        <div className='flex flex-row gap-x-8'>
            <CustomButton
                className="flex flex-row gap-x-2 items-center !border-[#6da423] !text-[#6da423] hover:!bg-[#ffffef]"
                type="button" variant="outline"
                onClick={handleConfirmAproveTreasury}
            >
                <span>
                    <CheckAproveIcon fill="#6da423" />
                </span>
                Confirmar
            </CustomButton>
            <CustomButton
                variant="outline"
                className="flex flex-row gap-x-2 items-center !border-red-600 !text-red-600 hover:!bg-red-50"
                type="button"
                onClick={openReturnInvestmentModal}
            >
                <HandDenegateIcon fill="#dc2626" />
                Devolver
            </CustomButton>
        </div>
    )
}
