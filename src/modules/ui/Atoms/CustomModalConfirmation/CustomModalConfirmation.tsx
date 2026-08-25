import { InfoCircleIcon, NotificationIcon, WarningIcon } from "@global/icons";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CustomButton } from "../CustomButton/CustomButton";
import type { ReactNode } from "react";

interface Props {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    content: ReactNode;
    question: string;
    labelPrimary?: string;
    labelSecundary?: string;
    isPending?: boolean;
    hidePrimary?: boolean;
}

export const CustomModalConfirmation = ({
    onClose,
    open,
    onConfirm,
    title,
    content,
    question,
    labelPrimary = "Confirmar",
    labelSecundary = "Cancelar",
    isPending = false,
    hidePrimary = false
}: Props) => {
    return (
        <CustomModal
            open={open}
            onClose={onClose}>
            <div className='flex items-center flex-col gap-4 justify-center gap-x-5 mt-[24px] text-blue-400 px-4 w-full'>
                <div className='flex flex-col items-center text-center gap-4'>
                    <WarningIcon className='size-20 text-blue-200' />

                    <h3 className='text-2xl sm:text-3xl font-bold'>
                        {title}
                    </h3>

                    <div className='text-sm sm:text-base'>
                        {content}
                    </div>

                    <p className='text-sm sm:text-base'>
                        {question}
                    </p>
                </div>

                {hidePrimary ? (
                    <div className='flex justify-center w-full px-2 py-3'>
                        <CustomButton
                            variant='outline'
                            onClick={onClose}
                            className='min-w-[160px] origin-center transform-gpu transition-transform duration-200 will-change-transform hover:scale-[1.03]'>
                            Aceptar
                        </CustomButton>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 gap-y-2 lg:gap-x-6 lg:grid-cols-2 w-full px-2 py-3'>
                        <CustomButton
                            variant='outline'
                            onClick={onClose}
                            className='origin-center transform-gpu transition-transform duration-200 will-change-transform hover:scale-[1.03]'>
                            {labelSecundary}
                        </CustomButton>
                        <CustomButton
                            onClick={onConfirm}
                            disabled={isPending}
                            className='origin-center transform-gpu transition-transform duration-200 will-change-transform hover:scale-[1.03]'>
                            {isPending ? 'Procesando...' : labelPrimary}
                        </CustomButton>
                    </div>
                )}
            </div>
        </CustomModal>
    );
};