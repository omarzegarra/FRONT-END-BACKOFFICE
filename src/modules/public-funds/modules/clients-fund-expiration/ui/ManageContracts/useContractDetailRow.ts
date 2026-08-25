import { IContractResponse } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { useGetDownloadContractTemplate } from "../../hooks/useGetDownloadContractTemplate"
import { useUploadSignedContract } from "../../hooks/useUploadSignedContract"
import { useClientFundExpContext } from "../../provider/ClientFundExpProvider"

export const useContractDetailRow = (
    contract: IContractResponse,
    onOpenUploadContract: (contract: IContractResponse) => void,
    onOpenPreviewContract: (contract: IContractResponse) => void
) => {

    const { profile } = useClientFundExpContext()

    const { downloadContractTemplateAsync } = useGetDownloadContractTemplate()

    /* ****************** Handlers ************************* */

    const handleDownloadTemplate = (contractId: number) => {
        downloadContractTemplateAsync(contractId)
    }

    const handleViewObservation = () => {
        // TODO: mostrar observación del contrato
    }

    const handleUploadContract = () => {
        onOpenUploadContract(contract)
    }

    const handleViewSignedContract = () => {
        onOpenPreviewContract(contract)
    }

    return {
        handleDownloadTemplate,
        handleViewObservation,
        handleUploadContract,
        handleViewSignedContract,
        profile
    }
}
