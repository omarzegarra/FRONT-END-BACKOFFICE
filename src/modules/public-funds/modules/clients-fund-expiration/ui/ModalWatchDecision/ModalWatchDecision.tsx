import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { CustomModal } from "@ui/CustomModal/CustomModal"
import { CustomTextarea } from "@ui/Atoms/CustomTextarea/CustomTextarea"
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton"

interface IWatchDecisionForm {
    observation: string
}

interface IModalWatchDecisionProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: (observation: string) => void
}

export const ModalWatchDecision = ({
    isOpen,
    onClose,
    onConfirm,
}: IModalWatchDecisionProps) => {

    const { control, handleSubmit, watch, reset } = useForm<IWatchDecisionForm>({
        mode: "all",
        defaultValues: { observation: "" }
    })

    const watchObservation = watch("observation")

    useEffect(() => {
        if (!isOpen) reset()
    }, [isOpen])

    const onSubmit = (formData: IWatchDecisionForm) => {
        onConfirm(formData.observation)
    }

    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}
            width="600px"
        >
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="px-4 py-4">

                <div className="flex items-center mb-4">
                    <h3 className="font-bold text-[24px] text-blue-400">
                        Motivo de Observación
                    </h3>
                </div>

                <CustomTextarea
                    control={control}
                    name="observation"
                    label="Observación"
                    placeholder="Digite observación"
                    width="w-full"
                    height="h-[80px]"
                />

                <div className="grid grid-cols-1 gap-y-[10px] gap-x-5 mt-[50px] sm:grid-cols-2">
                    <CustomButton
                        type="button"
                        variant="outline"
                        onClick={onClose}
                    >
                        Cancelar
                    </CustomButton>
                    <CustomButton
                        type="submit"
                        variant="primary"
                        disabled={!watchObservation}
                    >
                        Observar
                    </CustomButton>
                </div>
            </form>

        </CustomModal>
    )
}
