import { useSubscriptionContext } from '../../../provider/SubscriptionFundProvider';
import { useEffect } from 'react';
import { downloadDocFirmado } from '../../../services/subscription.service';
import { FilePreview2 } from '@ui/Atoms/FilePreview/FilePreview2';
import { toast } from 'react-toastify';
import { useMutation } from '@tanstack/react-query';
import { Perfiles } from 'modules/public-funds/interfaces/public-funds.interface';
import { SignedDocActionButtons } from './SignedDocActionButtons';
import { useModal } from '@global/hooks/useModal';
import { ModalRejectDocument } from './ModalRejectDocument';
import { useHandleAproveDoc } from './useHandleAproveDoc';
import { PLACEMENT_TYPE } from 'modules/public-funds/const';


export const ModalShowSignedDoc = () => {
    const { modalShowSignedDoc, investmentRequest, perfil, placementType } = useSubscriptionContext();
    const { open, closeModal } = modalShowSignedDoc;
    const isActionsEnabled = perfil == Perfiles.LEGAL && (investmentRequest.flagDocumento == "1" || investmentRequest.flagDocumento == "4");
    const { handlePreAproveRequest } = useHandleAproveDoc({ closeParent: closeModal });

    const modalRejectDoc = useModal();
    const {
        mutate: fetchSignedDoc,
        data: fileUrl,
        reset,
    } = useMutation({
        mutationFn: async () => {
            const file = await downloadDocFirmado({
                codigoRegistro: investmentRequest!.codRegistro,
                tipoOpe: placementType == PLACEMENT_TYPE.propio ? investmentRequest!.tipoOperacion : " ",
                fileExt: 'pdf',
            });
            return URL.createObjectURL(file.data);
        },
        onError: () => {
            toast.error('Recurso no encontrado');
            closeModal();
        },
    });

    useEffect(() => {
        if (open && investmentRequest) {
            fetchSignedDoc();
        } else {
            if (fileUrl) {
                URL.revokeObjectURL(fileUrl);
            }
            reset();
        }
    }, [open]);

    return (
        <>
            {
                modalRejectDoc.open && (
                    <ModalRejectDocument
                        onCloseParent={closeModal}
                        isOpen={modalRejectDoc.open}
                        onClose={modalRejectDoc.closeModal}
                    />
                )
            }
            <FilePreview2
                open={open}
                handleClose={closeModal}
                fileUrl={fileUrl ?? ''}>
                {
                    isActionsEnabled && (
                        <SignedDocActionButtons closeModal={closeModal} openModalReject={modalRejectDoc.openModal} aproveAction={handlePreAproveRequest} />
                    )
                }
            </FilePreview2>
        </>
    );
};