import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { CancelCircleIcon, EyeIcon, PencilEditIcon, SearchIcon } from "@global/icons";
import { Tooltip } from "@mui/material";
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon";
import { PdfIcon } from "@global/icons/PdfIcon";
import { DownloadIcon } from "@global/icons/DownloadIcon";
import AttachFileIcon from "@global/icons/AttachFileIcon";
import SearchFileIcon from "@global/icons/SearchFileIcon";
import { useSubscriptionContext } from "../../../provider/SubscriptionFundProvider";
import { useDownloadSubscriptionFile } from "../../../hooks/useDownloadSubscriptionFile";
import { useDownloadDocFirmado } from "../../../hooks/useDownloadDocFirmado";
import { IPublicFundSubscriptionFormat, Perfiles } from "modules/public-funds/interfaces/public-funds.interface";
import { INGRESO_CONSULTA_ROUTES, PLACEMENT_TYPE } from "modules/public-funds/const";
import Link from "next/link";
import { currencyFormat2 } from "@global/utils/currencyFormat";
import { useHandlePreAproveRequest } from "../../../hooks/useHandlePreAproveRequest";
import { LabelStatus } from "../LabelStatus/LabelStatus";

interface RowInvestmentRequestProps {
    investmentRequest: IPublicFundSubscriptionFormat;
}

export const RowInvestmentRequestPropio = ({ investmentRequest }: RowInvestmentRequestProps) => {
    const { openModalCancelRequest, openModalUploadSignedDoc,
        openShowSignedDoc, openModalInvestmentInfo,
        openModalShowCertificate, perfil, placementType } = useSubscriptionContext();
    const { downloadSubsFile: downloadContract } = useDownloadSubscriptionFile();
    const { downloadDocumentoFirmado } = useDownloadDocFirmado();
    const { downloadSubsFile: downloadOrdenCompra } = useDownloadSubscriptionFile();
    const { downloadSubsFile: downloadCronograma } = useDownloadSubscriptionFile();
    const { handlePreAproveRequest } = useHandlePreAproveRequest();

    const estado = investmentRequest.estadoSuscripcion;
    const tipoOpe = investmentRequest.tipoOperacion;
    const flagDoc = investmentRequest.flagDocumento;

    const isEditEnabled = estado == "1" && perfil == Perfiles.FUNCIONARIO;
    const isPreConfirmDisabled = !(estado == "1" && perfil == Perfiles.FUNCIONARIO);


    const isUploadSignedDocDisabled = !(
        (tipoOpe == "S" || tipoOpe == "C")
        && ((estado == "2" || estado == "5")
            && (flagDoc == "0" || flagDoc == "3")
            && (perfil == Perfiles.FUNCIONARIO || perfil == Perfiles.CONSULTA))
    );

    const isDownloadSignedDocDisabled = !(
        (estado == "2" || estado == "5")
        && flagDoc != "0"
        && (perfil == Perfiles.FUNCIONARIO || perfil == Perfiles.LEGAL || perfil == Perfiles.CONSULTA)
    );

    const isDownloadOrdenCompraDisabled = !(
        (estado == "5") && (perfil == Perfiles.CONSULTA || perfil == Perfiles.FUNCIONARIO || perfil == Perfiles.LEGAL)
    );

    const isDownloadContractDisabled = !(
        (estado == "5") &&
        (perfil == Perfiles.CONSULTA || perfil == Perfiles.FUNCIONARIO || perfil == Perfiles.LEGAL)
    );

    const isDownloadCronogramaDisabled = !(
        estado == "5" && (perfil == Perfiles.CONSULTA || perfil == Perfiles.FUNCIONARIO || perfil == Perfiles.LEGAL)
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
                            <span className="align-bottom">{investmentRequest.codRegistro}</span>
                        </Link>
                    ) : (
                        <span className="align-bottom">{investmentRequest.codRegistro}</span>
                    )
                }
            </CustomTableCell>
            <CustomTableCell
                width='130px'
                align='center'>
                    <span className="text-slate-600">{investmentRequest.processOriginFund}</span>
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                    <span className="text-slate-600">{investmentRequest.originFund}</span>
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                {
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
                    ) : (
                        <span className="align-bottom">{codSuscripcion}</span>
                    )
                }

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
                width='150px'
                align='center'>
                <span>{investmentRequest.usuario}</span>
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
                {investmentRequest.cantCuotas}
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                {currencyFormat2(investmentRequest.valorCuota, 2, 4)}
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                {investmentRequest.fechaInversion}
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                {currencyFormat2(investmentRequest.importeSuscripcion, 2, 4)}
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                {investmentRequest.descMonedaSuscripcion}
            </CustomTableCell>
            <CustomTableCell
                width='200px'
                align='center'
                >
                <LabelStatus title={investmentRequest.descEstSuscripcion} codeStatus={investmentRequest.estadoSuscripcion}/>
            </CustomTableCell>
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
                    <button type="button" onClick={() => openModalInvestmentInfo(investmentRequest)}
                        className="cursor-pointer ml-2 text-blue-200">
                        <Tooltip title="Ver solicitud" placement="top" arrow>
                            <span>
                                <EyeIcon />
                            </span>
                        </Tooltip>
                    </button>
                    <button type="button" disabled={isDownloadContractDisabled} className={isDownloadContractDisabled ? "cursor-not-allowed" : undefined}
                        onClick={() => downloadContract({
                            codReg: investmentRequest.codRegistro,
                            tipoDoc: "C"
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
                                tipoOpe: placementType == PLACEMENT_TYPE.propio ? investmentRequest.tipoOperacion : " "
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
            {
                placementType == PLACEMENT_TYPE.tercero && (
                    <CustomTableCell
                        width='180px'
                        align='center'>
                        <div className="flex items-center justify-center gap-4">
                            <button type="button" disabled={isDownloadOrdenCompraDisabled}
                                onClick={() => downloadOrdenCompra({
                                    codReg: investmentRequest.codRegistro,
                                    tipoDoc: "O"
                                })}
                                className={isDownloadOrdenCompraDisabled ? "cursor-not-allowed" : undefined}>
                                <Tooltip title="Descargar orden de compra" placement="top" arrow>
                                    <span>
                                        <PdfIcon iconColor={isDownloadOrdenCompraDisabled ? "#C8C8C8" : "#fd8533"} />
                                    </span>
                                </Tooltip>
                            </button>
                        </div>
                    </CustomTableCell>
                )
            }

            <CustomTableCell
                width='180px'
                align='center'>
                <div className="flex items-center justify-center gap-4">
                    <button type="button" disabled={isDownloadCronogramaDisabled}
                        onClick={() => downloadCronograma({
                            codReg: investmentRequest.codRegistro,
                            tipoDoc: "F"
                        })}
                        className={isDownloadCronogramaDisabled ? "cursor-not-allowed" : undefined}>
                        <Tooltip title="Descargar cronograma final" placement="top" arrow>
                            <span>
                                <PdfIcon iconColor={isDownloadCronogramaDisabled ? "#C8C8C8" : "#fd8533"} />
                            </span>
                        </Tooltip>
                    </button>
                </div>
            </CustomTableCell>
        </>
    );
};
