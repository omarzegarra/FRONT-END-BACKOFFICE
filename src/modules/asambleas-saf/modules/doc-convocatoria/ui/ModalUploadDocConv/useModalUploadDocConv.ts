import { useModal } from "@global/hooks/useModal";
import { useState } from "react";
import { useUploadDocConvocatoria } from "../../hooks/useUploadDocConvocatoria";
import { useConvocatoriaContext } from "../../provider/ConvocatoriaProvider";

export const useModalUploadDocConv = () => {

    const modalMethods = useModal();
    const [ uploadFile, setUploadFile ] = useState<File>(null);
    const { asambleaGestionConv } = useConvocatoriaContext();

    const { mutateAsync, isPendingUpload } = useUploadDocConvocatoria();

    const handleSignedCPUpload = async (file: File) => {
        setUploadFile(file);
        modalMethods.openModal()
    };

    const onConfirmAction = async () => {
        const formData = new FormData();
        formData.append("filePart", uploadFile);
        formData.append("anio", asambleaGestionConv.anio);
        formData.append("codFon", asambleaGestionConv.codFon);
        formData.append("nomAbrevFon", asambleaGestionConv.nomAbrevFon);
        formData.append("docId", asambleaGestionConv.docId);
        formData.append("docName", asambleaGestionConv.docName);
        formData.append("docIdsReq", asambleaGestionConv.docIdsReq);

        mutateAsync(formData);
        modalMethods.closeModal();
    }

    return {
        handleSignedCPUpload,
        modalMethods,
        isPendingUpload,
        onConfirmAction,
        asambleaGestionConv
    };
};
