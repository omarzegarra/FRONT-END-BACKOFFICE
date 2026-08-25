import { useEffect, useState } from "react"
import { useModal } from "@global/hooks/useModal"
import { IClientFundExpirationResponse, IContractResponse } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { PROFILES_FUNDEXPIRATION, STATES_DOCUMENT_FUNDEXPIRATION, STATES_DOCUMENT_INDV } from "modules/public-funds/modules/clients-fund-expiration/const"
import { useGetContractsByDecision } from "../../hooks/useGetContractsByDecision"
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows"
import { useClientFundExpContext } from "../../provider/ClientFundExpProvider"
import { useUpdateStateContractMgm } from "../../hooks/useUpdateStateContractMgm"
import { STATES_GESTION_DOCS } from "modules/asambleas-saf/modules/doc-convocatoria/const/doc-convocatoria.const"

export const useModalContractDetail = (clientDecision: IClientFundExpirationResponse, isOpen: boolean, onClose: () => void) => {

    /* ****************** States ************************* */
    const { profile } = useClientFundExpContext()

    const modalUploadSignedContractMethods = useModal()
    const [contractToUpload, setContractToUpload] = useState<IContractResponse | null>(null)

    const modalPreviewSignedContractMethods = useModal()
    const [contractToPreview, setContractToPreview] = useState<IContractResponse | null>(null)


    /* ****************** Custom hooks y Querys ************************* */
    const { listContractsByDecision, isFetchingContractsByDecision, refetchContractsByDecision } = useGetContractsByDecision(clientDecision?.clientManageId)
    const { updateStateContractMgmAsync } = useUpdateStateContractMgm();

    /* ******************************************************************* */

    let enabledSaveManagement = false;

    switch (profile) {
            case PROFILES_FUNDEXPIRATION.COMMERCIAL: {
                if (String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.PENDING.ID || 
                    String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.OBSERVED.ID) {
                    enabledSaveManagement = !listContractsByDecision
                        .filter(contract => String(contract.individualStatusId) !== STATES_DOCUMENT_INDV.REVIEWED.ID)
                        .some(contract => String(contract.individualStatusId) !== STATES_DOCUMENT_INDV.ATTACHED.ID)
                
                } else {
                    enabledSaveManagement = false
                }
                break
            }
            case PROFILES_FUNDEXPIRATION.LEGAL:
                if (String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.PENDING.ID || 
                    String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.OBSERVED.ID) {
                    enabledSaveManagement = !listContractsByDecision
                        .filter(contract => String(contract.individualStatusId) !== STATES_DOCUMENT_INDV.REVIEWED.ID)
                        .some(contract => String(contract.individualStatusId) !== STATES_DOCUMENT_INDV.ATTACHED.ID )

                } else if (String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.ATTACHED.ID) {
                    enabledSaveManagement = !listContractsByDecision.some(contract => String(contract.individualStatusId) === STATES_DOCUMENT_INDV.ATTACHED.ID )
                
                } else {
                    enabledSaveManagement = false
                }
                break
            default:
                enabledSaveManagement = false
        }

    const totalContracts = listContractsByDecision.length
    
    const attachedCount = listContractsByDecision.filter(c =>
        String(c.individualStatusId) === STATES_DOCUMENT_FUNDEXPIRATION.ATTACHED.ID
    ).length

    const reviewedCount = listContractsByDecision.filter(c =>
        String(c.individualStatusId) === STATES_DOCUMENT_FUNDEXPIRATION.OBSERVED.ID ||
        String(c.individualStatusId) === STATES_DOCUMENT_FUNDEXPIRATION.REVIEWED.ID
    ).length

    useEffect(() => {
        if (isOpen) {
            refetchContractsByDecision()
        }
    }, [isOpen, clientDecision])

    const { parentRef, virtualizer } = useVirtualizedRows({
            items: listContractsByDecision,
            estimateSize: 200,
        });

    /* ****************** Handlers ************************* */

    const handleCancel = (onClose: () => void) => {
        onClose()
    }

    const handleConfirm = async () => {
        await updateStateContractMgmAsync(clientDecision?.clientManageId)
        onClose()
    }

    const handleOpenUploadContract = (contract: IContractResponse) => {
        setContractToUpload(contract)
        modalUploadSignedContractMethods.openModal()
    }

    const handleOpenPreviewContract = (contract: IContractResponse) => {
        setContractToPreview(contract)
        modalPreviewSignedContractMethods.openModal()
    }

    return {
        totalContracts,
        attachedCount,
        enabledSaveManagement,
        handleCancel,
        handleConfirm,
        modalUploadSignedContractMethods,
        contractToUpload,
        handleOpenUploadContract,
        modalPreviewSignedContractMethods,
        contractToPreview,
        handleOpenPreviewContract,
        listContractsByDecision, 
        isFetchingContractsByDecision,
        parentRef, 
        virtualizer,
        profile,
        reviewedCount
    }
}
