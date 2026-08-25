import { useGeneradorCPContext } from "../provider/GenCartaPoderProvider"
import GeneradorCPFilters from "./GeneradorMainView/GeneradorCPFilters"
import { GeneradorCPTable } from "./GeneradorMainView/GeneradorCPTable"
import { ModalPreviewCPoder } from "./GeneradorMainView/ModalPreviewCPoder";
import { ModalUploadSignedCP } from "./ModalUploadSignedCP/ModalUploadSignedCP";

export const GeneradorCartaPoder = () => {

    const { modalUploadSignedCP, modalGeneratedCPoder } = useGeneradorCPContext();

    return (

        <>
            {
                modalUploadSignedCP.open && (
                    <ModalUploadSignedCP
                        isOpen={modalUploadSignedCP.open}
                        onClose={modalUploadSignedCP.closeModal}
                    />
                )
            }

            {
                modalGeneratedCPoder.open && (
                    <ModalPreviewCPoder/>
                )
            }

            <GeneradorCPFilters />
            <GeneradorCPTable />
        </>
    )

}