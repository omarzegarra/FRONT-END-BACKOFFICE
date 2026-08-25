import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomTextarea } from "@ui/Atoms/CustomTextarea/CustomTextarea";
import { useRejectDocument } from "./useRejectDocument";

interface Props {
    onClose: () => void;
    isOpen: boolean;
    onCloseParent: () => void;
}

export const FormRejectDocument = ({ onClose, onCloseParent }: Props) => {
    const { handleSubmit, control } = useRejectDocument({ onClose, onCloseParent });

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
                    Observar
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
