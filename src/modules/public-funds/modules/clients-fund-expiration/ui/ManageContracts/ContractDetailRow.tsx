import { Tooltip } from "@mui/material"
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell"
import { LabelStatus } from "modules/public-funds/atoms/LabelStatus"
import { DocumentUploadIcon, DownloadArrowIcon, EyeOutlineIcon } from "@global/icons"
import { formatDateString } from "modules/public-funds/utils/formatUtils"
import { CONTRACT_TYPE, DOC_STATUS_INDV_BG_STYLES, DOC_STATUS_INDV_STYLES, PROFILES_FUNDEXPIRATION, STATES_DOCUMENT_FUNDEXPIRATION, STATES_DOCUMENT_INDV } from "modules/public-funds/modules/clients-fund-expiration/const"
import { IClientFundExpirationResponse, IContractResponse } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { useContractDetailRow } from "./useContractDetailRow"
import SearchFileIcon from "@global/icons/SearchFileIcon"

interface IProps {
    contract: IContractResponse
    clientDecision: IClientFundExpirationResponse
    onOpenUploadContract: (contract: IContractResponse) => void
    onOpenPreviewContract: (contract: IContractResponse) => void
}

export const ContractDetailRow = ({ contract, clientDecision, onOpenUploadContract, onOpenPreviewContract }: IProps) => {

    const {
        handleDownloadTemplate,
        handleViewObservation,
        handleUploadContract,
        handleViewSignedContract,
        profile
    } = useContractDetailRow(contract, onOpenUploadContract, onOpenPreviewContract)

    const enableAttachedFile =
        profile === PROFILES_FUNDEXPIRATION.COMMERCIAL
            ? (String(clientDecision.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.PENDING.ID ||
                String(clientDecision.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.OBSERVED.ID) &&
            (String(contract.individualStatusId) === STATES_DOCUMENT_INDV.PENDING.ID ||
                String(contract.individualStatusId) === STATES_DOCUMENT_INDV.OBSERVED.ID)

            : profile === PROFILES_FUNDEXPIRATION.LEGAL
                ? (String(clientDecision.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.PENDING.ID ||
                    String(clientDecision.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.OBSERVED.ID) &&
                (String(contract.individualStatusId) === STATES_DOCUMENT_INDV.PENDING.ID ||
                    String(contract.individualStatusId) === STATES_DOCUMENT_INDV.OBSERVED.ID)

                : false;

    const enableReviewFile = profile === PROFILES_FUNDEXPIRATION.COMMERCIAL
        ? contract.fileExists
        : profile === PROFILES_FUNDEXPIRATION.LEGAL
            ? contract.fileExists
            : false;

    const showObservationContract = (String(contract.individualStatusId) === STATES_DOCUMENT_INDV.OBSERVED.ID ||
        String(contract.individualStatusId) === STATES_DOCUMENT_INDV.ATTACHED.ID) &&
        !!contract.observation;

    return (
        <>
            <CustomTableCell width="100px" align="center">
                {Object.values(CONTRACT_TYPE).find(t => t.ID === String(contract.contractType)).TEXT}
            </CustomTableCell>

            <CustomTableCell width="180px" align="center">
                {contract.fundName}
            </CustomTableCell>

            <CustomTableCell width="100px" align="center">
                {formatDateString(contract.date)}
            </CustomTableCell>

            <CustomTableCell width="70px" align="center">
                <div className="flex items-center justify-center">
                    <button
                        type="button"
                        className="flex items-center justify-center border border-[2px] border-blue-200 text-blue-200 rounded-[8px] w-6 h-6"
                        onClick={() => handleDownloadTemplate(contract.id)}
                    >
                        <DownloadArrowIcon sx={{ fontSize: 15 }} />
                    </button>
                </div>
            </CustomTableCell>

            <CustomTableCell width="130px" align="center">
                <div className="flex items-center justify-center">
                    <LabelStatus
                        title={contract.individualStatus}
                        codeStatus={String(contract.individualStatusId)}
                        bgStyles={DOC_STATUS_INDV_BG_STYLES}
                        textStyles={DOC_STATUS_INDV_STYLES}
                        width={110}
                    />
                </div>
            </CustomTableCell>

            <CustomTableCell width="100px" align="center">
                <button
                    type="button"
                    disabled={!showObservationContract}
                    onClick={handleViewObservation}
                >
                    <Tooltip title={!showObservationContract ? "" : contract.observation ?? ""} placement="top" arrow>
                        <span>
                            <EyeOutlineIcon
                                sx={{
                                    fontSize: 24,
                                    color: !showObservationContract ? "#C8C8C8" : undefined
                                }}
                            />
                        </span>
                    </Tooltip>
                </button>
            </CustomTableCell>

            <CustomTableCell width="120px" align="center">
                <div className="flex items-center justify-center gap-3">
                    <button
                        type="button"
                        onClick={handleUploadContract}
                        disabled={!enableAttachedFile}
                    >
                        <Tooltip title="Adjuntar contrato" placement="top" arrow>
                            <span>
                                <DocumentUploadIcon sx={{
                                    fontSize: 24,
                                    color: !enableAttachedFile ? "#C8C8C8" : "#1164E7"
                                }} />
                            </span>
                        </Tooltip>
                    </button>

                    <button
                        type="button"
                        disabled={!enableReviewFile}
                        onClick={handleViewSignedContract}
                    >
                        <Tooltip title="Ver contrato firmado" placement="top" arrow>
                            <span>
                                <SearchFileIcon
                                    size={24}
                                    color={!enableReviewFile ? "#C8C8C8" : undefined}
                                />
                            </span>
                        </Tooltip>
                    </button>
                </div>
            </CustomTableCell>
        </>
    )
}
