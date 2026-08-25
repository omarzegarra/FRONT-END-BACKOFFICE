import { PencilEditIcon, SearchIcon, TaskSquareIcon, UserGroupIcon } from "@global/icons"
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell"
import { FUNDEXP_PROCESS, FUNDEXPIRATION_STATUS_BG_STYLES, FUNDEXPIRATION_STATUS_TEXT_STYLES, STATUS_FUNDEXPIRATION } from "modules/public-funds/const"
import { CustomModalConfirmation } from "@ui/Atoms/CustomModalConfirmation/CustomModalConfirmation"
import { useModal } from "@global/hooks/useModal"
import { IFundExpConfigResponse } from "../../interfaces/fund-expiration.interface"
import { useUpdateStateFundExp } from "../../hooks/useUpdateStateFundExp"
import { CycleIcon } from "@global/icons/CycleIcon"
import { MessageQuestionIcon } from "@global/icons/MessageQuestionIcon"
import { LabelStatus } from "modules/public-funds/atoms/LabelStatus"
import { Tooltip } from "@mui/material"
import { useUploadInitialNomina } from "../../hooks/useUploadInitialNomina"

interface FundExpConfigRowProps {
    fundExpConfig: IFundExpConfigResponse,
    openModalManageMethod: (itemRow: IFundExpConfigResponse) => void;
    openModalManageDecision: (itemRow: IFundExpConfigResponse) => void;
    openModalManageOption: (itemRow: IFundExpConfigResponse) => void;
    openModalManageForm: (itemRow: IFundExpConfigResponse) => void;
    openModalInfo: (id: string) => void;
}

export const FundExpirationConfigRow = ({ fundExpConfig, openModalManageMethod, openModalManageDecision,
    openModalManageOption, openModalManageForm, openModalInfo }: FundExpConfigRowProps) => {

    const { updateStateFundExpirationAsync } = useUpdateStateFundExp();
    const { uploadInitialNominaAsync } = useUploadInitialNomina();

    const modalMethods = useModal();
    const confirmModalUpload = useModal();

    const onConfirmAction = () => {
        let updateObj = {
            stateId: getNextState(fundExpConfig.status),
            fundProcessId: Number(fundExpConfig.id)
        }

        updateStateFundExpirationAsync(updateObj)
        modalMethods.closeModal()
    }

    const onConfirmUploadAction = () => {
        uploadInitialNominaAsync(String(fundExpConfig.id))
        modalMethods.closeModal()
    }

    const getNextState = (currentStatusId: string): string => {
        switch (currentStatusId) {
            case STATUS_FUNDEXPIRATION.PENDING.ID:
                return STATUS_FUNDEXPIRATION.PROCESS.ID;
            case STATUS_FUNDEXPIRATION.PROCESS.ID:
                return STATUS_FUNDEXPIRATION.FINISHED.ID;
            case STATUS_FUNDEXPIRATION.PENDING.TEXT:
                return STATUS_FUNDEXPIRATION.PENDING.ID;
            default:
                return STATUS_FUNDEXPIRATION.PROCESS.ID;
        }
    }

    const getStatusTextById = (statusId: string): string => {
        return Object.values(STATUS_FUNDEXPIRATION).find(status => status.ID === statusId).TEXT
    }

    const buildMsgUpdateState = (statusId: string) => {
        return "¿Está seguro que desea cambiar el estado a " +
            getStatusTextById(getNextState(statusId)) + "?"
    }

    const disabledStateUpdate = !fundExpConfig.id || fundExpConfig.processCatalogId !== Number(FUNDEXP_PROCESS.CONTINUIDAD)
        || fundExpConfig.status === STATUS_FUNDEXPIRATION.FINISHED.ID;

    return (
        <>
            <>
                <CustomTableCell width="80px" align="center">
                    <div className="flex items-center justify-center h-full">
                        <button
                            type="button"
                            onClick={() => openModalManageForm(fundExpConfig)}
                            className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                            disabled={fundExpConfig.status === STATUS_FUNDEXPIRATION.FINISHED.ID}
                        >
                            <PencilEditIcon />
                        </button>
                    </div>
                </CustomTableCell>

                <CustomTableCell
                    width='140px'
                    align='center'>
                    <div className="flex items-center justify-center gap-3">
                        {fundExpConfig.processCatalogDescription}
                        <button
                            type="button"
                            onClick={() => openModalInfo(String(fundExpConfig.id))}
                            className="cursor-pointer text-blue-200"

                        >
                            <MessageQuestionIcon fill="auto" />
                        </button>
                    </div>
                </CustomTableCell>
                <CustomTableCell
                    width='100px'
                    align='center'>
                    <button
                        type="button"
                        onClick={confirmModalUpload.openModal}
                        className="cursor-pointer text-blue-200"
                    >
                        <UserGroupIcon fill="auto" />
                    </button>
                </CustomTableCell>
                <CustomTableCell
                    width='120px'
                    align='center'>
                    {fundExpConfig.startDate}
                </CustomTableCell>
                <CustomTableCell
                    width='120px'
                    align='center'>
                    {fundExpConfig.endDate}
                </CustomTableCell>
                <CustomTableCell
                    width='110px'
                    align='center'>
                    <button
                        type="button"
                        onClick={() => openModalManageDecision(fundExpConfig)}
                        className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                        disabled={fundExpConfig.processCatalogId !== Number(FUNDEXP_PROCESS.CONTINUIDAD)}
                    >
                        <SearchIcon fill="auto" />
                    </button>
                </CustomTableCell>

                <CustomTableCell
                    width='90px'
                    align='center'>
                    <button
                        type="button"
                        onClick={() => openModalManageMethod(fundExpConfig)}
                        className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                        disabled={fundExpConfig.processCatalogId !== Number(FUNDEXP_PROCESS.CONTINUIDAD)}
                    >
                        <SearchIcon fill="auto" />
                    </button>
                </CustomTableCell>

                <CustomTableCell
                    width='100px'
                    align='center'>
                    <button
                        type="button"
                        onClick={() => openModalManageOption(fundExpConfig)}
                        className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                        disabled={fundExpConfig.processCatalogId !== Number(FUNDEXP_PROCESS.CONTINUIDAD)}
                    >
                        <SearchIcon fill="auto" />
                    </button>
                </CustomTableCell>

                <CustomTableCell
                    width='220px'
                    align='center'>
                    <div className="flex items-center gap-2 w-full justify-center">
                        <Tooltip
                            title={'Actualizar estado a: ' + getStatusTextById(getNextState(String(fundExpConfig.status)))}
                            disableHoverListener={String(fundExpConfig.status) === STATUS_FUNDEXPIRATION.FINISHED.ID}
                        >
                            <button
                                type="button"
                                onClick={modalMethods.openModal}
                                className="py-2.5 px-3 rounded-[5px] border border-blue-200 disabled:opacity-40 disabled:cursor-not-allowed"
                                disabled={disabledStateUpdate}
                            >
                                <CycleIcon iconColor="#136cf3" size={18} />
                            </button>

                        </Tooltip>
                        <LabelStatus
                            title={fundExpConfig.statusDescription}
                            codeStatus={fundExpConfig.status === "" ? STATUS_FUNDEXPIRATION.PENDING.ID : fundExpConfig.status}
                            bgStyles={FUNDEXPIRATION_STATUS_BG_STYLES}
                            textStyles={FUNDEXPIRATION_STATUS_TEXT_STYLES}
                            width={160}
                        />
                    </div>
                </CustomTableCell>
            </>

            <CustomModalConfirmation
                onClose={modalMethods.closeModal}
                open={modalMethods.open}
                onConfirm={onConfirmAction}
                title={'Actualizar Estado de Proceso'}
                content={buildMsgUpdateState(fundExpConfig.status)}
                question=''
            />

            <CustomModalConfirmation
                onClose={confirmModalUpload.closeModal}
                open={confirmModalUpload.open}
                onConfirm={onConfirmUploadAction}
                title={'Carga Inicial de Nómina'}
                content={'¿Estás seguro que deseas hacer la Carga Inicial?'}
                question=''
            />

        </>

    )
}