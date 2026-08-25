import { useMutation } from "@tanstack/react-query";
import { FilePreview2 } from "@ui/Atoms/FilePreview/FilePreview2";
import { useGeneradorCPContext } from "../../provider/GenCartaPoderProvider";
import { downloadCPGenerado } from "../../service/generador-cp.service";
import { toast } from "react-toastify";
import { useEffect } from "react";



export const ModalPreviewCPoder = () => {
    const { modalGeneratedCPoder, fileNameModal } = useGeneradorCPContext();

    const {mutate: fetchGeneratedDoc, data: fileUrl, reset} = useMutation({
        mutationFn: async () => {
            const file = await downloadCPGenerado(fileNameModal);
            return URL.createObjectURL(file.data);
        },
        onError: (error) => {
            toast.error('Error al previsualizar documento');
        },
    });

    useEffect(() => {
        if (open && fileNameModal) {
            fetchGeneratedDoc();
        } else {
            if (fileUrl) {
                URL.revokeObjectURL(fileUrl);
            }
            reset();
        }
    }, [modalGeneratedCPoder.open]);

    return (
        <>
            <FilePreview2
                open={modalGeneratedCPoder.open}
                handleClose={modalGeneratedCPoder.closeModal}
                fileUrl={fileUrl ?? ''}>
            </FilePreview2>
        </>
    );
};