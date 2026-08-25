import { Skeleton, TableRow } from "@mui/material"
import { CustomModal } from "@ui/CustomModal/CustomModal"
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer"
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead"
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell"
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody"
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton"
import { HEADER_COLUMNS_CONTRACT_DETAIL, PROFILES_FUNDEXPIRATION, STATES_DOCUMENT_FUNDEXPIRATION } from "modules/public-funds/modules/clients-fund-expiration/const"
import { ContractDetailRow } from "./ContractDetailRow"
import { useModalContractDetail } from "./useModalContractDetail"
import { ModalUploadSignedContract } from "./ModalUploadSignedContract"
import { ModalPreviewSignedContract } from "./ModalPreviewSignedContract"
import { IClientFundExpirationResponse } from "../../interfaces/client-fundexp.interface"

interface IProps {
    isOpen: boolean
    onClose: () => void
    clientDecision: IClientFundExpirationResponse
}

export const ModalContractDetail = ({ isOpen, onClose, clientDecision }: IProps) => {

    const {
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
    } = useModalContractDetail(clientDecision, isOpen, onClose)

    let attachContractsMessage = ""

    switch (profile) {
        case PROFILES_FUNDEXPIRATION.COMMERCIAL: {
            if (String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.PENDING.ID) {
                attachContractsMessage = `Debes adjuntar todos los contratos para guardar (${attachedCount}/${totalContracts}).`
            } else if (String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.OBSERVED.ID) {
                attachContractsMessage = `Se requiere cargar los contratos que presentan observaciones, para continuar.`
            } else if (String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.ATTACHED.ID ||
                String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.REVIEWED.ID
            ) {
                attachContractsMessage = ""
            }
            break
        }

        case PROFILES_FUNDEXPIRATION.LEGAL:
            if (String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.ATTACHED.ID) {
                attachContractsMessage = `Abre cada contrato para aprobar u observar (${reviewedCount}/${totalContracts}).`
            } else if (String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.OBSERVED.ID) {
                attachContractsMessage = `Se requiere cargar los contratos que presentan observaciones, para continuar.`
            } else if (String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.PENDING.ID) {
                attachContractsMessage = `Debes adjuntar todos los contratos para guardar (${attachedCount}/${totalContracts}).`
            } else if (String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.REVIEWED.ID) {
                attachContractsMessage = ""
            }
            break
        default:
            attachContractsMessage = ""
    }

    let showSaveManagement = true

    switch (profile) {
        case PROFILES_FUNDEXPIRATION.COMMERCIAL: {
            if (String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.ATTACHED.ID ||
                String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.REVIEWED.ID) {
                showSaveManagement = false;
            } else {
                showSaveManagement = true;
            }
            break
        }

        case PROFILES_FUNDEXPIRATION.LEGAL:
            if (String(clientDecision?.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.REVIEWED.ID) {
                showSaveManagement = false;
            } else {
                showSaveManagement = true;
            }
            break
        default:
            showSaveManagement = false
    }

    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}
            width="1200px"
        >
            <div className="px-4 py-4">

                <div className="flex items-center">
                    <h3 className="font-bold text-[24px] text-blue-400">
                        {`Contrato de Transferencia (Id Decisión: ${clientDecision?.clientManageId})`}
                    </h3>
                </div>
                <div className="flex items-center mb-5">
                    <h1 className="font-normal text-[10px] text-blue-400 lg:text-[15px]">
                        {`Cliente: ${clientDecision?.clientName}`}
                    </h1>
                </div>

                {isFetchingContractsByDecision
                    ? <Skeleton
                        variant='rectangular'
                        height={100}
                    />
                    : <CustomTableContainer parentRef={parentRef} data={virtualizer.getVirtualItems()}>
                        <CustomTableHead>
                            <TableRow>
                                {HEADER_COLUMNS_CONTRACT_DETAIL.map((col) => (
                                    <CustomTableCell align="center" width={col.width} key={col.id}>
                                        {col.label}
                                    </CustomTableCell>
                                ))}
                            </TableRow>
                        </CustomTableHead>

                        <CustomTableBody virtualizer={virtualizer}>

                            {virtualizer.getVirtualItems().map((virtualRow) => {

                                const contract = listContractsByDecision[virtualRow.index];

                                return (
                                    <TableRow
                                        data-index={virtualRow.index}
                                        key={virtualRow.index}
                                        ref={virtualizer.measureElement}
                                        style={{
                                            transform: `translateY(${virtualRow.start}px)`,
                                            position: 'absolute',
                                            width: '100%',
                                            display: "table",
                                            tableLayout: "fixed",
                                            backgroundColor: '#FFF',
                                        }}
                                    >
                                        <ContractDetailRow
                                            contract={contract}
                                            onOpenUploadContract={handleOpenUploadContract}
                                            onOpenPreviewContract={handleOpenPreviewContract}
                                            clientDecision={clientDecision}
                                        />
                                    </TableRow>
                                )
                            })}

                        </CustomTableBody>
                    </CustomTableContainer>
                }



                <p className="text-sm text-gray-400 mt-4">
                    {attachContractsMessage}
                </p>

                {showSaveManagement
                    ? <div className="grid grid-cols-1 gap-y-[10px] gap-x-5 mt-[20px] sm:grid-cols-2">
                        <CustomButton
                            type="button"
                            variant="outline"
                            onClick={() => handleCancel(onClose)}
                        >
                            Cancelar
                        </CustomButton>
                        <CustomButton
                            type="button"
                            variant="primary"
                            disabled={!enabledSaveManagement}
                            onClick={handleConfirm}
                        >
                            Guardar
                        </CustomButton>
                    </div>
                    : <></>
                }


            </div>

            <ModalUploadSignedContract
                isOpen={modalUploadSignedContractMethods.open}
                onClose={modalUploadSignedContractMethods.closeModal}
                contractId={contractToUpload?.id ?? 0}
            />

            <ModalPreviewSignedContract
                contract={contractToPreview}
                modalPreviewSignedContract={modalPreviewSignedContractMethods}
                clientDecision={clientDecision}
            />

        </CustomModal>
    )
}
