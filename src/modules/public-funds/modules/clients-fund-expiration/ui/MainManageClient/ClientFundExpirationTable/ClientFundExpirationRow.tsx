import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton"
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon"
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell"
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox"
import { Tooltip } from "@mui/material"
import { IClientFundExpirationResponse } from "../../../interfaces/client-fundexp.interface"
import { CLIENT_EXPIRATION_BG_STYLES, CLIENT_EXPIRATION_TEXT_STYLES, DOCUMENT_STATUS_STYLES, PROFILES_FUNDEXPIRATION, STATES_CLIENT_DECISION, STATES_DOCUMENT_FUNDEXPIRATION } from "../../../const"
import { LabelStatus } from "modules/public-funds/atoms/LabelStatus"
import { LabelStatusIcon } from "modules/public-funds/atoms/LabelStatusIcon"
import { formatCurrencyInput, formatDateString } from "modules/public-funds/utils/formatUtils"
import { useClientFundExpContext } from "../../../provider/ClientFundExpProvider"
import { getDocumentStatusTextById, getStatusTextById } from "modules/public-funds/utils"
import { useGetClientDecisionById } from "../../../hooks/useGetClientDecisionById"
import { DocumentTextIcon, EyeOutlineIcon, SmsIcon } from "@global/icons"
import { STATES_GESTION_DOCS } from "modules/asambleas-saf/modules/doc-convocatoria/const/doc-convocatoria.const"

interface ClientRowProps {
    clientFundExpConfig: IClientFundExpirationResponse
    onOpenPreConfirm: (clientFundExpConfig: IClientFundExpirationResponse) => void
    onOpenContractDetail: (clientFundExpConfig: IClientFundExpirationResponse) => void
}

export const ClientFundExpirationRow = ({ clientFundExpConfig, onOpenPreConfirm, onOpenContractDetail }: ClientRowProps) => {

    const { setSelectedClientFundExp, profile, selectedClientsToMigrate, toggleSelectClientToMigrate } = useClientFundExpContext()
    const { getClientDecisionByIdAsync } = useGetClientDecisionById()

    const handleOpenDecisionManagement = () => {
        setSelectedClientFundExp(clientFundExpConfig)
        getClientDecisionByIdAsync(clientFundExpConfig.clientManageId)
    }

    const enablePreConfirm =
        profile === PROFILES_FUNDEXPIRATION.COMMERCIAL
            ? clientFundExpConfig.manageable && clientFundExpConfig.status === STATES_CLIENT_DECISION.PENDING.ID && !!clientFundExpConfig.methodCatalogCode
            : profile === PROFILES_FUNDEXPIRATION.COMMERCIAL
                ? false
                : profile === PROFILES_FUNDEXPIRATION.LEGAL
                    ? false
                    : false;

    const enableManage = profile === PROFILES_FUNDEXPIRATION.COMMERCIAL
        ? !clientFundExpConfig.manageable
        : profile === PROFILES_FUNDEXPIRATION.TREASURY
            ? clientFundExpConfig.status === STATES_CLIENT_DECISION.PENDING.ID
            : profile === PROFILES_FUNDEXPIRATION.LEGAL
                ? clientFundExpConfig.status === STATES_CLIENT_DECISION.PENDING.ID
                : false

    const enableManageContract = String(clientFundExpConfig.contractStatusCode) !== STATES_DOCUMENT_FUNDEXPIRATION.NOT_REQUIRED.ID;

    const enableSelectToMigrate = clientFundExpConfig.status === STATES_CLIENT_DECISION.CONFIRMED.ID;

    const contractStateText = String(clientFundExpConfig.contractStatusCode) === STATES_DOCUMENT_FUNDEXPIRATION.OBSERVED.ID
        ? clientFundExpConfig.contractObservationCount !== 0
            ? getDocumentStatusTextById(String(clientFundExpConfig.contractStatusCode)) + " - " + clientFundExpConfig.contractObservationCount
            : getDocumentStatusTextById(String(clientFundExpConfig.contractStatusCode))
        : getDocumentStatusTextById(String(clientFundExpConfig.contractStatusCode));

    return (
        <>
            {profile === PROFILES_FUNDEXPIRATION.TREASURY &&
                <CustomTableCell width="60px" align="center">
                    <CustomCheckbox
                        checked={selectedClientsToMigrate.some((c) => c.clientManageId === clientFundExpConfig.clientManageId)}
                        onChange={() => toggleSelectClientToMigrate(clientFundExpConfig)}
                        disabled={!enableSelectToMigrate}
                    />
                </CustomTableCell>
            }

            <CustomTableCell width="100px" align="center">
                {clientFundExpConfig.clientManageId}
            </CustomTableCell>
            <CustomTableCell width="280px" align="center">
                {clientFundExpConfig.functionaryName}
            </CustomTableCell>

            <CustomTableCell width="90px" align="center">
                {clientFundExpConfig.clientCode}
            </CustomTableCell>

            <CustomTableCell width="100px" align="center">
                {clientFundExpConfig.clientSabCode}
            </CustomTableCell>

            <CustomTableCell width="280px" align="center">
                {clientFundExpConfig.clientName}
            </CustomTableCell>

            <CustomTableCell width="200px" align="center">
                {clientFundExpConfig.fundName}
            </CustomTableCell>

            <CustomTableCell width="140px" align="center">
                {formatDateString(clientFundExpConfig.fundExpirationDate)}
            </CustomTableCell>

            <CustomTableCell width="110px" align="center">
                {clientFundExpConfig.currencyName}
            </CustomTableCell>

            <CustomTableCell width="150px" align="center">
                {formatCurrencyInput(clientFundExpConfig.amount)}
            </CustomTableCell>

            <CustomTableCell width="150px" align="center">
                {formatCurrencyInput(clientFundExpConfig.netInterest)}
            </CustomTableCell>

            <CustomTableCell width="150px" align="center">
                {formatCurrencyInput(clientFundExpConfig.netAmount)}
            </CustomTableCell>

            <CustomTableCell width="190px" align="center">
                <div className="flex items-center justify-center">
                    <LabelStatus
                        title={getStatusTextById(clientFundExpConfig.status)}
                        codeStatus={clientFundExpConfig.status}
                        bgStyles={CLIENT_EXPIRATION_BG_STYLES}
                        textStyles={CLIENT_EXPIRATION_TEXT_STYLES}
                        width={190}
                    />
                </div>
            </CustomTableCell>

            <CustomTableCell width="140px" align="center">
                {clientFundExpConfig.processName}
            </CustomTableCell>

            <CustomTableCell width="180px" align="center">
                <div className="flex items-center justify-center gap-4">
                    <button
                        type="button"
                        disabled={!enablePreConfirm}
                        onClick={() => onOpenPreConfirm(clientFundExpConfig)}
                    >
                        <Tooltip title="Pre confirmar" placement="top" arrow>
                            <span>
                                <CheckAproveIcon
                                    size={28}
                                    iconColor={!enablePreConfirm ? "#C8C8C8" : "#12AC59"}
                                />
                            </span>
                        </Tooltip>
                    </button>

                    <button
                        type="button"
                        disabled={!clientFundExpConfig.statusObservation}
                        onClick={() => { }}
                    >
                        <Tooltip title={clientFundExpConfig.statusObservation} placement="top" arrow>
                            <span>
                                <EyeOutlineIcon
                                    sx={{
                                        fontSize: 28,
                                        color: !clientFundExpConfig.statusObservation ? "#C8C8C8" : undefined
                                    }}
                                />
                            </span>
                        </Tooltip>
                    </button>
                </div>

            </CustomTableCell>

            <CustomTableCell width="200px" align="center">
                {clientFundExpConfig.decisionName ?? '-'}
            </CustomTableCell>

            <CustomTableCell width="200px" align="center">
                {clientFundExpConfig.methodName ?? '-'}
            </CustomTableCell>

            <CustomTableCell width="180px" align="center">
                <div className="flex items-center justify-center">
                    {clientFundExpConfig.contractStatusCode !== null && clientFundExpConfig.contractStatusCode !== undefined
                        ? <button type="button" disabled={!enableManageContract} onClick={() => onOpenContractDetail(clientFundExpConfig)}>
                            <LabelStatusIcon
                                title={contractStateText}
                                codeStatus={String(clientFundExpConfig.contractStatusCode)}
                                colorStyles={DOCUMENT_STATUS_STYLES}
                                icon={DocumentTextIcon}
                                width={170}
                            />
                        </button>
                        : '-'
                    }
                </div>
            </CustomTableCell>

            <CustomTableCell width="180px" align="center">
                <div className="flex items-center justify-center">
                    {clientFundExpConfig.transferLetter
                        ? <LabelStatusIcon
                            title={getDocumentStatusTextById(String(clientFundExpConfig.transferLetter))}
                            codeStatus={String(clientFundExpConfig.transferLetter)}
                            colorStyles={DOCUMENT_STATUS_STYLES}
                            icon={SmsIcon}
                        />
                        : '-'
                    }
                </div>
            </CustomTableCell>

            <CustomTableCell width="160px" align="center">
                <div className="flex items-center justify-center">
                    <CustomButton
                        variant="primary"
                        sizes="sm"
                        type="button"
                        onClick={() => handleOpenDecisionManagement()}
                        disabled={enableManage}
                    >
                        {clientFundExpConfig.status === STATES_CLIENT_DECISION.PENDING.ID
                            ? 'Gestionar'
                            : 'Ver detalle'
                        }
                    </CustomButton>
                </div>
            </CustomTableCell>
        </>
    )
}
