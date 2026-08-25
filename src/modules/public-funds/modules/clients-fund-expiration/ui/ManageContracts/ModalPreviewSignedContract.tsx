import { useMemo, useState } from 'react';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { FilePreview2 } from '@ui/Atoms/FilePreview/FilePreview2';
import { CustomTextarea } from '@ui/Atoms/CustomTextarea/CustomTextarea';
import { IModals } from '@global/interface/modals.interface';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CheckIcon } from '@global/icons';
import { showPreviewSignedContract } from '../../services/client-fundexp.service';
import { useClientFundExpContext } from '../../provider/ClientFundExpProvider';
import { useApproveSignedContract } from '../../hooks/useApproveSignedContract';
import { PROFILES_FUNDEXPIRATION, STATES_DOCUMENT_FUNDEXPIRATION, STATES_DOCUMENT_INDV } from '../../const';
import { IClientFundExpirationResponse, IContractResponse } from '../../interfaces/client-fundexp.interface';

interface IModalPreviewSignedContractProps {
    contract: IContractResponse
    clientDecision: IClientFundExpirationResponse
    modalPreviewSignedContract: IModals;
}

const observationSchema = yup.object().shape({
    observation: yup.string().trim().required("La observación es requerida").max(200, "No debe exceder los 200 caracteres."),
});

type ObservationSchema = yup.InferType<typeof observationSchema>;

export const ModalPreviewSignedContract = ({ contract, clientDecision, modalPreviewSignedContract }: IModalPreviewSignedContractProps) => {

    const { approveSignedContractAsync } = useApproveSignedContract()

    const { open, closeModal } = modalPreviewSignedContract;
    const { profile } = useClientFundExpContext()
    const [showObservation, setShowObservation] = useState(false)

    const showReviewButtons =
    profile === PROFILES_FUNDEXPIRATION.LEGAL
        ? String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.ATTACHED.ID &&
        String(contract?.individualStatusId) === STATES_DOCUMENT_INDV.ATTACHED.ID
        : false;

    const { control, handleSubmit, reset, formState: { isValid, errors } } = useForm<ObservationSchema>({
        mode: "all",
        resolver: yupResolver(observationSchema),
        defaultValues: { observation: "" }
    })

    const fileUrl = useMemo(() => {
        if (!open) return '';
        return showPreviewSignedContract(contract?.id);
    }, [open, contract?.id]);

    const handleOpenObservation = () => {
        setShowObservation(true)
    }

    const handleCancelObservation = () => {
        reset()
        setShowObservation(false)
    }

    const handleSaveObservation = async (formData: ObservationSchema) => {
        await approveSignedContractAsync({
            contractId: contract?.id,
            statusCode: Number(STATES_DOCUMENT_INDV.OBSERVED.ID),
            observation: formData.observation
        })
        reset()
        setShowObservation(false)
        closeModal()
    }

    const handleApproveContract = async () => {
        await approveSignedContractAsync({
            contractId: contract?.id,
            statusCode: Number(STATES_DOCUMENT_INDV.REVIEWED.ID),
            observation: ""
        })
        reset()
        setShowObservation(false)
        closeModal()
    }

    return (
        <FilePreview2
            open={open}
            handleClose={() => {
                setShowObservation(false)
                closeModal()
            }}
            fileUrl={fileUrl}
            fileExt="pdf"
        >
            {profile === PROFILES_FUNDEXPIRATION.LEGAL
                ? showObservation
                    ? <form
                        onSubmit={handleSubmit(handleSaveObservation)}
                        className="flex flex-col gap-y-3 pb-2 w-full px-3"
                    >
                        <div className='flex mb-8'>
                            <CustomTextarea
                                control={control}
                                name="observation"
                                label="Motivo de la observación *"
                                placeholder="Describe aquí..."
                                width="w-full"
                                height="h-[80px]"
                            />
                        </div>

                        {errors.observation && (
                            <div className="text-red-600 text-xs -mt-4 mb-2">
                                {errors.observation.message}
                            </div>
                        )}

                        <div className='flex flex-row gap-x-3'>
                            <CustomButton
                                className="flex flex-row w-full gap-x-2 items-center"
                                type="button"
                                variant="outline"
                                onClick={handleCancelObservation}
                            >
                                Cancelar
                            </CustomButton>
                            <CustomButton
                                variant="primary"
                                className="flex flex-row w-full gap-x-2 items-center"
                                type="submit"
                                disabled={!isValid}
                            >
                                Guardar observación
                            </CustomButton>
                        </div>
                    </form>
                    : showReviewButtons
                        ? <div className='flex flex-row gap-x-3 pb-2 w-full px-3'>
                            <CustomButton
                                className="flex flex-row w-full gap-x-2 items-center !border-red-600 !text-red-600"
                                type="button" variant="outline"
                                onClick={handleOpenObservation}
                            >
                                Observar
                            </CustomButton>
                            <CustomButton
                                variant="primary"
                                className="flex flex-row w-full gap-x-2 items-center !border-[#6da423]"
                                type="button"
                                onClick={() => handleApproveContract()}
                            >
                                <CheckIcon />
                                Aprobar
                            </CustomButton>

                        </div>
                        : <></>

                : <></>
            }
        </FilePreview2>

    );
}
