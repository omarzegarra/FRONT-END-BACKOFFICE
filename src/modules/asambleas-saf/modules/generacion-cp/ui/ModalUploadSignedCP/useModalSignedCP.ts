import { useModal } from "@global/hooks/useModal";
import { useUploadSignedCP } from "../../hooks/useUploadSignedCP";
import { useGeneradorCPContext } from "../../provider/GenCartaPoderProvider";
import { useState } from "react";

export const useModalSignedCP = () => {

    const modalMethods = useModal();
    const [ uploadFile, setUploadFile ] = useState<File>(null);
    const { clienteCartaPoder } = useGeneradorCPContext();

    const { mutateAsync, isPendingUpload } = useUploadSignedCP();

    const handleSignedCPUpload = async (file: File) => {
        setUploadFile(file);
        modalMethods.openModal()
    };

    const onConfirmAction = async () => {
        const formData = new FormData();
        formData.append("filePart", uploadFile);
        formData.append("anioAsamblea", String(clienteCartaPoder.anioAsamblea));
        formData.append("codFondo", clienteCartaPoder.codFondo);
        formData.append("codParticipe", clienteCartaPoder.codParticipe);

        mutateAsync(formData);
        modalMethods.closeModal();
    }

    return {
        handleSignedCPUpload,
        modalMethods,
        isPendingUpload,
        onConfirmAction
    };
};
