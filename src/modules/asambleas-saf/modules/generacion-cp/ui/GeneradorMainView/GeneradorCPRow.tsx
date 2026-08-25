import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { IGenCartaPoderResp } from "../../interface/generador-cp.interface";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { DocumentTextIcon, FileApproveIcon, InfoCircleIcon, LinkIcon, SmsTrackingIcon, WarningIcon } from "@global/icons";
import SearchFileIcon from "@global/icons/SearchFileIcon";
import { DocumentDownloadIcon } from "modules/asambleas-saf/atoms/DocumentDownloadIcon";
import AttachFileIcon from "@global/icons/AttachFileIcon";
import { STATES_CARTAPODER, TIPO_FIRMA } from "../../const/generador-cp";
import { LabelStatus } from "modules/asambleas-saf/atoms/LabelStatus";
import { useGeneradorCPRow } from "./useGeneradorCPRow";
import { Tooltip } from "@mui/material";
import { SwitchChangeStatus } from "modules/asambleas-saf/atoms/SwitchChangeStatus";
import { getCartaPoderKeys } from "../../adapter/generador-cp.adapter";

interface CartaPoderRowProps {
    clienteCartaPoder: IGenCartaPoderResp,
    handleDownloadCP: (fileName: string) => void,
    isUserSAF: String
}

export const ClienteCartaPoderRow = ({ clienteCartaPoder, handleDownloadCP, isUserSAF }: CartaPoderRowProps) => {

    const { listCartasPoder, handleSelectCartasPoder, listSelectedCPFirma, handleSelectCPFirma, handleSendSignatureCP,
        openModalUploadSignedCP, handleDownloadSignedCP, openModalGeneratedCPoder, handleGenerateCPIndividual, handleGetFirma
    } = useGeneradorCPRow();

    const disableGenerate = clienteCartaPoder.estado === STATES_CARTAPODER.SIGNED.ID ||
        clienteCartaPoder.enableCP === "0";

    const disableSign = clienteCartaPoder.estado === STATES_CARTAPODER.PENDING.ID || clienteCartaPoder.estado === STATES_CARTAPODER.SIGNED.ID;

    const disableLinkFirma = clienteCartaPoder.estado !== STATES_CARTAPODER.PEND_SIGNATURE.ID ||
        clienteCartaPoder.enableCP === "0" || clienteCartaPoder.tipoFirma === TIPO_FIRMA.MANUAL;

    const hiddenEnableCalQuorum = clienteCartaPoder.estado !== STATES_CARTAPODER.GENERATED.ID

    return (
        <>
            <CustomTableCell width="95px" align="center">
                {
                    clienteCartaPoder.enableCP !== null && clienteCartaPoder.enableCP !== ""
                        ? <div className="flex items-center justify-center gap-x-2 h-full">

                            <div className="flex items-center justify-center h-full">
                                <button
                                    type="button"
                                    onClick={() => handleGenerateCPIndividual(clienteCartaPoder)}
                                    className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                                    disabled={disableGenerate}
                                >
                                    <DocumentTextIcon />
                                </button>
                            </div>

                            <div className="flex items-center justify-center h-full">
                                <CustomCheckbox
                                    disabled={disableGenerate}
                                    checked={listCartasPoder.includes(clienteCartaPoder)}
                                    onChange={() => handleSelectCartasPoder(clienteCartaPoder)}
                                />
                            </div>

                        </div>
                        : <div className="flex items-center justify-center">
                            <Tooltip title="Falta Configurar">
                                <button
                                    type="button"
                                >
                                    <WarningIcon />
                                </button>
                            </Tooltip>

                        </div>
                }

            </CustomTableCell>
            <CustomTableCell
                width='90px'
                align='center'>
                {clienteCartaPoder.anioAsamblea}
            </CustomTableCell>
            <CustomTableCell
                width='70px'
                align='center'>
                {clienteCartaPoder.codParticipe}
            </CustomTableCell>
            <CustomTableCell
                width='190px'
                align='center'>
                {clienteCartaPoder.nomParticipe}
            </CustomTableCell>
            <CustomTableCell
                width='190px'
                align='center'>
                {clienteCartaPoder.nomFondo}
            </CustomTableCell>
            <CustomTableCell
                width='110px'
                align='center'>
                {clienteCartaPoder.porcParticip} %
            </CustomTableCell>
            <CustomTableCell
                width='130px'
                align='center'>
                <div className="flex items-center justify-center gap-3">
                    <button
                        type="button"
                        onClick={() => handleDownloadCP(clienteCartaPoder.nameFile)}
                        className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                        disabled={clienteCartaPoder.estado === STATES_CARTAPODER.PENDING.ID}
                    >
                        <DocumentDownloadIcon />
                    </button>

                    <button
                        type="button"
                        onClick={() => openModalGeneratedCPoder(clienteCartaPoder.nameFile)}
                        className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                        disabled={clienteCartaPoder.estado === STATES_CARTAPODER.PENDING.ID}
                    >
                        <SearchFileIcon />
                    </button>
                    <button
                        className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                        type="button"
                        onClick={() => handleDownloadSignedCP(clienteCartaPoder)}
                        disabled={
                            clienteCartaPoder.estado !== STATES_CARTAPODER.SIGNED.ID ||
                            !clienteCartaPoder.enableCP
                        }
                    >
                        <FileApproveIcon />
                    </button>
                </div>
            </CustomTableCell>

            <CustomTableCell width="80px" align="center">
                {clienteCartaPoder.tipoFirma !== null && clienteCartaPoder.tipoFirma !== ""
                    ? clienteCartaPoder.tipoFirma === TIPO_FIRMA.MANUAL

                        ? <div className="flex items-center justify-center">
                            <button
                                type="button"
                                onClick={() => openModalUploadSignedCP(clienteCartaPoder)}
                                className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                                disabled={disableSign}
                            >
                                <AttachFileIcon />

                            </button>
                        </div>
                        : <div className="flex items-center justify-center gap-x-2 h-full">
                            <div className="flex items-center justify-center h-full">
                                <button
                                    type="button"
                                    onClick={() => handleSendSignatureCP(clienteCartaPoder)}
                                    className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                                    disabled={disableSign}
                                >
                                    <SmsTrackingIcon />
                                </button>
                            </div>

                            <div className="flex items-center justify-center h-full">
                                <CustomCheckbox
                                    disabled={disableSign}
                                    checked={listSelectedCPFirma.includes(clienteCartaPoder)}
                                    onChange={() => handleSelectCPFirma(clienteCartaPoder)}
                                />
                            </div>

                        </div>

                    : <div className="flex items-center justify-center">
                        <Tooltip title="Falta Configurar">
                            <button type="button">
                                <WarningIcon />
                            </button>
                        </Tooltip>
                    </div>

                }

            </CustomTableCell>
            <CustomTableCell width="80px" align="center">
                <div className="flex justify-center items-center">
                    <button type="button"
                        disabled={disableLinkFirma}
                        className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                        onClick={() => handleGetFirma(clienteCartaPoder.contractId)}
                    >
                        <LinkIcon />
                    </button>

                </div>
            </CustomTableCell>
            <CustomTableCell
                width='140px'
                align='center'>
                <LabelStatus title={clienteCartaPoder.estadoDesc} codeStatus={clienteCartaPoder.estado} />
            </CustomTableCell>

            <CustomTableCell
                width='150px'
                align='center'>
                {
                    !hiddenEnableCalQuorum ? (
                        <div className='flex items-center justify-center'>
                            <SwitchChangeStatus
                                cpKeys={getCartaPoderKeys(clienteCartaPoder)}
                                enableCalQuo={clienteCartaPoder.enableCalQuorum}
                                disabled={isUserSAF === 'N'}
                            />
                        </div>
                    ) : '-'
                }

            </CustomTableCell>

        </>
    );
};