import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { useModalReturnSubscription } from "./useModalReturnSubscription";
import { CustomTextarea } from "@ui/Atoms/CustomTextarea/CustomTextarea";

interface Props {
    onClose: () => void;
    isOpen: boolean;
    onCloseModalInvesmentInfo: () => void;
}

export const FormReturnSubscription = ({ onClose, onCloseModalInvesmentInfo }: Props) => {
    const { handleSubmit, control } = useModalReturnSubscription({ onClose, onCloseModalInvesmentInfo });

    return (
        <form onSubmit={handleSubmit}
            className="py-4 w-full px-2"
        >
            <CustomTextarea
                control={control}
                name="observation"
                label="Observación"
                width='100%'
            />
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-4'>
                <CustomButton
                    type='submit'
                    variant='report'
                    className='w-full'
                    sizes='md'>
                    Devolver
                </CustomButton>
                <CustomButton
                    type='button'
                    variant='outline'
                    className='w-full'
                    sizes='md'
                    onClick={onClose}>
                    Cancelar
                </CustomButton>
            </div>
        </form>
    )
}
