import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CancelCircleIcon, EyeIcon, PencilEditIcon } from "@global/icons";
import { Tooltip } from "@mui/material";
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon";
import { PdfIcon } from "@global/icons/PdfIcon";
import { DownloadIcon } from "@global/icons/DownloadIcon";
import AttachFileIcon from "@global/icons/AttachFileIcon";
import SearchFileIcon from "@global/icons/SearchFileIcon";
import { useDownloadSubscriptionFile } from "../../../hooks/useDownloadSubscriptionFile";
import { useDownloadDocFirmado } from "../../../hooks/useDownloadDocFirmado";
import Link from "next/link";
import { currencyFormat2 } from "@global/utils/currencyFormat";
import { useHandlePreAproveRequest } from "../../../hooks/useHandlePreAproveRequest";
import { LabelStatus } from "../LabelStatus/LabelStatus";
import { useFMSubscriptionContext } from "../../../provider/FMSubscriptionFundProvider";
import { Perfiles } from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { IMutualFundSubscriptionFormat } from "../../../interfaces/subscription.interface";
import { CANAL_VALUES, DIGITAL_MODE_BY_STATUS, INGRESO_CONSULTA_ROUTES } from "modules/mutual-funds/const";

interface RowInvestmentRequest {
    investmentRequest: IMutualFundSubscriptionFormat;
}

export const RowInvestmentRequest = ({ investmentRequest }: RowInvestmentRequest) => {
    const { openModalCancelRequest, openModalUploadSignedDoc,
        openShowSignedDoc, openModalInvestmentInfo,
        openModalShowCertificate, openModalDigitalSubscription, perfil } = useFMSubscriptionContext();
    const { downloadSubsFile: downloadContract } = useDownloadSubscriptionFile();
    const { downloadDocumentoFirmado } = useDownloadDocFirmado();
    const { handlePreAproveRequest } = useHandlePreAproveRequest();

    const estado = investmentRequest.estadoSuscripcion;
    const flagDoc = investmentRequest.flagDocumento;

    /**
     * Disyuntiva del icono OJO (solo Suscripciones | Tesorería):
     * canal DIGITAL + estado con modo mapeado -> nuevo popup "Validación de la inversión".
     * Canal TRADICIONAL u otros estados -> comportamiento actual (ModalInvestmentInfo), sin cambios.
     */
    const canal = (investmentRequest.canal || "").trim().toUpperCase();
    const rowStatusLabel = (investmentRequest.descEstSuscripcion || "").trim().toUpperCase();
    const opensDigitalModal = perfil === Perfiles.TESORERIA
        && canal === CANAL_VALUES.DIGITAL
        && !!DIGITAL_MODE_BY_STATUS[rowStatusLabel];

    const handleShowRequest = () => {
        if (opensDigitalModal) {
            openModalDigitalSubscription(investmentRequest);
            return;
        }
        openModalInvestmentInfo(investmentRequest);
    };

    const isEditEnabled = estado == "1" && perfil == Perfiles.FUNCIONARIO;
    const isPreConfirmDisabled = !(estado == "1" && perfil == Perfiles.FUNCIONARIO);


    const isUploadSignedDocDisabled = !(
        ((estado == "2" || estado == "5")
            && (flagDoc == "0" || flagDoc == "3")
            && (perfil == Perfiles.FUNCIONARIO || perfil == Perfiles.CONSULTA))
    );

    const isDownloadSignedDocDisabled = !(
        (estado == "2" || estado == "5")
        && flagDoc != "0"
        && (perfil == Perfiles.FUNCIONARIO || perfil == Perfiles.LEGAL || perfil == Perfiles.CONSULTA)
    );

    const isDownloadContractDisabled = !(
        (estado == "5") &&
        (perfil == Perfiles.CONSULTA || perfil == Perfiles.FUNCIONARIO || perfil == Perfiles.LEGAL)
    );

    const isDownloadCertificateEnabled = estado == "5" && Number(investmentRequest.codSuscripcion) > 0
        && (perfil == Perfiles.FUNCIONARIO || perfil == Perfiles.LEGAL || perfil == Perfiles.CONSULTA);

    const codSuscripcion = (Number(investmentRequest.estLiq) >= 0
        && Number(investmentRequest.estLiq) < 5
        && Number(investmentRequest.codSuscripcion) > 0) ? investmentRequest.codSuscripcion : "-";


    let estadoDocLabel = "";
    switch (flagDoc) {
        case "1":
        case "4": estadoDocLabel = "En revisión"; break;
        case "3": estadoDocLabel = "Observado"; break;
        case "2": estadoDocLabel = "Aprobado"; break;
    }

    return (
        <>
            <CustomTableCell
                width='120px'
                align='center'
            >
                {
                    isEditEnabled ? (
                        <Link
                            href={`${INGRESO_CONSULTA_ROUTES.depositos}/${investmentRequest.codRegistro}`}
                            className="flex gap-x-2 items-center justify-center"
                        >
                            <PencilEditIcon />
                            <span className="align-bottom">{investmentRequest.codRegistroDisplay}</span>
                        </Link>
                    ) : (
                        <span className="align-bottom">{investmentRequest.codRegistroDisplay}</span>
                    )
                }
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                {/* {
                    isDownloadCertificateEnabled ? (
                        <div className="flex flex-col gap-y-3 items-center">
                            <button type="button" onClick={() => openModalShowCertificate(investmentRequest)}
                            >
                                <Tooltip title="Ver certificado de participación" placement="top" arrow>
                                    <span>
                                        <SearchFileIcon />
                                    </span>
                                </Tooltip>
                            </button>
                            <span className="align-bottom">{codSuscripcion}</span>
                        </div>
                    ) : ( */}
                        <span className="align-bottom">{codSuscripcion}</span>
                    {/* )
                } */}

            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                <div className="flex flex-col gap-y-1">
                    <span>{investmentRequest.fechaRegistro}</span>
                    <span className="text-slate-600">{investmentRequest.horaRegistro}</span>
                </div>
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                <div className="flex flex-col">
                    <span>{investmentRequest.codigosab} - {investmentRequest.codParticipe}</span>
                    <span className="text-slate-600">{investmentRequest.nombreParticipe}</span>
                </div>
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                {investmentRequest.nombreFondo}
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                {currencyFormat2(investmentRequest.importeSuscripcion, 2, 4)}
            </CustomTableCell>
            <CustomTableCell
                width='200px'
                align='center'
                >
                <LabelStatus title={investmentRequest.descEstSuscripcion} codeStatus={investmentRequest.estadoSuscripcion}/>
            </CustomTableCell>
            {
                perfil === Perfiles.TESORERIA && (
                    <CustomTableCell
                        width='120px'
                        align='center'>
                        {investmentRequest.canal || "-"}
                    </CustomTableCell>
                )
            }
            <CustomTableCell
                width='120px'
                align='center'>
                <div className="flex items-center justify-center gap-4">
                    <button type="button" disabled={isPreConfirmDisabled} className={isPreConfirmDisabled ? "cursor-not-allowed" : undefined}
                        onClick={() => handlePreAproveRequest(investmentRequest.codRegistro)}
                    >
                        <Tooltip title="Pre confirmar solicitud" placement="top" arrow>
                            <span>
                                <CheckAproveIcon size={28} iconColor={isPreConfirmDisabled ? "#C8C8C8" : "#12AC59"} />
                            </span>
                        </Tooltip>
                    </button>

                    <button type="button" disabled={isPreConfirmDisabled} className={isPreConfirmDisabled ? "cursor-not-allowed" : undefined}
                        onClick={() => openModalCancelRequest(investmentRequest)}>
                        <Tooltip title="Anular solicitud" placement="top" arrow>
                            <span>
                                <CancelCircleIcon color={isPreConfirmDisabled ? "#C8C8C8" : "#c82b2b"} size={28} />
                            </span>
                        </Tooltip>
                    </button>
                </div>
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <div className="flex items-center justify-center gap-4">
                    <button type="button" onClick={handleShowRequest}
                        className="cursor-pointer ml-2 text-blue-200">
                        <Tooltip title="Ver solicitud" placement="top" arrow>
                            <span>
                                <EyeIcon />
                            </span>
                        </Tooltip>
                    </button>
                    <button type="button" disabled={isDownloadContractDisabled} className={isDownloadContractDisabled ? "cursor-not-allowed" : undefined}
                        onClick={() => downloadContract({
                            codReg: investmentRequest.codRegistro
                        })}>
                        <Tooltip title="Descargar contrato" placement="top" arrow>
                            <span>
                                <PdfIcon iconColor={isDownloadContractDisabled ? "#C8C8C8" : "#3b0f4f"} />
                            </span>
                        </Tooltip>
                    </button>
                </div>
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                <div className="w-full flex flex-col gap-y-4">
                    <span>{estadoDocLabel}</span>
                    <div className="flex items-center justify-center gap-4">
                        <button type="button" disabled={isDownloadSignedDocDisabled} className={isDownloadSignedDocDisabled ? "cursor-not-allowed" : undefined}
                            onClick={() => downloadDocumentoFirmado({
                                codigoRegistro: investmentRequest.codRegistro,
                                fileExt: investmentRequest.extensionDocumento,
                            })}>
                            <Tooltip title="Descargar documento firmado" placement="top" arrow>
                                <span>
                                    <DownloadIcon fill={isDownloadSignedDocDisabled ? "#C8C8C8" : "#1164e7"} size={26} />
                                </span>
                            </Tooltip>
                        </button>

                        <button type="button" disabled={isUploadSignedDocDisabled} className={isUploadSignedDocDisabled ? "cursor-not-allowed" : undefined}
                            onClick={() => openModalUploadSignedDoc(investmentRequest)}>
                            <Tooltip title="Subir pdf" placement="top" arrow>
                                <span>
                                    <AttachFileIcon size={28} color={isUploadSignedDocDisabled ? "#C8C8C8" : "#1164e7"} />
                                </span>
                            </Tooltip>
                        </button>

                        <button type="button" disabled={isDownloadSignedDocDisabled} className={isDownloadSignedDocDisabled ? "cursor-not-allowed" : undefined}
                            onClick={() => openShowSignedDoc(investmentRequest)}>
                            <Tooltip title="Ver archivo" placement="top" arrow>
                                <span>
                                    <SearchFileIcon size={24} color={isDownloadSignedDocDisabled ? "#C8C8C8" : "currentColor"} />
                                </span>
                            </Tooltip>
                        </button>
                    </div>
                </div>
            </CustomTableCell>
        </>
    );
};
