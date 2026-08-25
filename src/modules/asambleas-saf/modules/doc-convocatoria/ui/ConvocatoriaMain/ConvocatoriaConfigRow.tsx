import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { IDocAsambleaResp, IGestionConvocatoriaResp } from "../../interface/convocatoria.interface";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { useConvocatoriaContext } from "../../provider/ConvocatoriaProvider";
import { ClipFileIcon, DocumentTextIcon, FileApproveIcon } from "@global/icons";
import AttachFileIcon from "@global/icons/AttachFileIcon";
import { LabelStatus } from "modules/asambleas-saf/atoms/LabelStatus";
import { DownloadIcon } from "@global/icons/DownloadIcon";
import { GESTION_CONV_BG_STYLES, GESTION_CONV_TEXT_STYLES } from "modules/asambleas-saf/const";
import { CODE_DOCS_CONVOC, STATES_GESTION_DOCS } from "../../const/doc-convocatoria.const";
import { formatAsambleaGestionReq } from "../../adapter/doc-convocatoria.adapter";
import { useConvocatoriaConfigRow } from "./useConvocatoriaConfigRow";

interface ConvConfigRowProps {
    convocatoriaConfig: IGestionConvocatoriaResp
}

export const ConvocatoriaConfigRow = ({ convocatoriaConfig }: ConvConfigRowProps) => {

    const { handleDownloadDocument } = useConvocatoriaConfigRow()

    const { listSelectedConvConfig, handleSelectConvocatoriaConf, openModalUploadDocConv, listSelectedPublicar, handleSelectPublicar, listSelectedSend, handleSelectSend } = useConvocatoriaContext()

    //Falta una condicion
    const disableAllActions = convocatoriaConfig.agendaClosed !== 'S' || convocatoriaConfig.estado === STATES_GESTION_DOCS.COMUNICADO;

    const disableUploadFiles = convocatoriaConfig.esquela === "" || convocatoriaConfig.docInform === "";
    
    const disableEnviar = convocatoriaConfig.estado !== STATES_GESTION_DOCS.PUBLICADO;
    const disableGenerate = convocatoriaConfig.estado === STATES_GESTION_DOCS.COMUNICADO;
    const disablePublicar = convocatoriaConfig.estado === STATES_GESTION_DOCS.COMUNICADO || convocatoriaConfig.estado === STATES_GESTION_DOCS.PENDIENTE;

    const validateDocumentGenerated = (docId: string, docsGenerated: IDocAsambleaResp[]) => {
          return !docsGenerated.some(d => d.docId === docId);
    }

    const getFileNameByCode = (docId: string, docsGenerated: IDocAsambleaResp[]) => {
        return docsGenerated
            .find(d => d.docId === docId)
            ?.docName ?? null;
    }

    return (
        <>
            <CustomTableCell width="110px" align="center">
                <div className="flex items-center justify-center h-full">
                    <CustomCheckbox
                        disabled={disableAllActions || disableGenerate}
                        checked={listSelectedConvConfig.includes(convocatoriaConfig)}
                        onChange={() => handleSelectConvocatoriaConf(convocatoriaConfig)}
                    />
                </div>
            </CustomTableCell>
            <CustomTableCell
                width='90px'
                align='center'>
                {convocatoriaConfig.codFon}
            </CustomTableCell>
            <CustomTableCell
                width='200px'
                align='center'>
                {convocatoriaConfig.nomFon}
            </CustomTableCell>
            <CustomTableCell
                width='130px'
                align='center'>
                {/* Esquela */}
                <button
                    type="button"
                    onClick={() => handleDownloadDocument(convocatoriaConfig.esquela)}
                    className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={convocatoriaConfig.esquela === ""}
                >
                    <FileApproveIcon />

                </button>
            </CustomTableCell>
            <CustomTableCell
                width='115px'
                align='center'>
                {/* Documento Informativo */}
                <button
                    type="button"
                    onClick={() => handleDownloadDocument(convocatoriaConfig.docInform)}
                    className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={convocatoriaConfig.docInform === ""}
                >
                    <FileApproveIcon />
                </button>
            </CustomTableCell>
            <CustomTableCell
                width='130px'
                align='center'>
                {/* EEFF Auditados Anuales */}
                {
                    convocatoriaConfig.docsReq.indexOf(CODE_DOCS_CONVOC.EEFF.ID) === -1
                        ? '-'
                        : <div className="flex items-center justify-center gap-3">
                            <button
                                type="button"
                                onClick={() => openModalUploadDocConv(formatAsambleaGestionReq(convocatoriaConfig, CODE_DOCS_CONVOC.EEFF.ID, CODE_DOCS_CONVOC.EEFF.TEXT))}
                                className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                                disabled={disableUploadFiles || disableAllActions}
                            >
                                <AttachFileIcon />
                            </button>

                            <button
                                type="button"
                                onClick={() => handleDownloadDocument(getFileNameByCode(CODE_DOCS_CONVOC.EEFF.ID, convocatoriaConfig.docsGenerated))}
                                className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                                disabled={validateDocumentGenerated(CODE_DOCS_CONVOC.EEFF.ID, convocatoriaConfig.docsGenerated)}
                            >
                                <FileApproveIcon />
                            </button>

                        </div>

                }

            </CustomTableCell>
            <CustomTableCell
                width='130px'
                align='center'>
                {/* Memoria Anual */}
                {
                    convocatoriaConfig.docsReq.indexOf(CODE_DOCS_CONVOC.MEM_ANUAL.ID) === -1
                        ? '-'
                        : <div className="flex items-center justify-center gap-3">
                            <button
                                type="button"
                                onClick={() => openModalUploadDocConv(formatAsambleaGestionReq(convocatoriaConfig, CODE_DOCS_CONVOC.MEM_ANUAL.ID,
                                    CODE_DOCS_CONVOC.MEM_ANUAL.TEXT))}
                                className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                                disabled={disableUploadFiles || disableAllActions}
                            >
                                <AttachFileIcon />
                            </button>

                            <button
                                type="button"
                                onClick={() => handleDownloadDocument(getFileNameByCode(CODE_DOCS_CONVOC.MEM_ANUAL.ID, convocatoriaConfig.docsGenerated))}
                                className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                                disabled={validateDocumentGenerated(CODE_DOCS_CONVOC.MEM_ANUAL.ID, convocatoriaConfig.docsGenerated)}
                            >
                                <FileApproveIcon />
                            </button>

                        </div>
                }

            </CustomTableCell>

            <CustomTableCell
                width='130px'
                align='center'>
                {/* Informe del CDV */}
                {
                    convocatoriaConfig.docsReq.indexOf(CODE_DOCS_CONVOC.INF_CDV.ID) === -1
                        ? '-'
                        : <div className="flex items-center justify-center gap-3">
                            <button
                                type="button"
                                onClick={() => openModalUploadDocConv(formatAsambleaGestionReq(convocatoriaConfig, CODE_DOCS_CONVOC.INF_CDV.ID,
                                    CODE_DOCS_CONVOC.INF_CDV.TEXT))}
                                className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                                disabled={disableUploadFiles || disableAllActions}
                            >
                                <AttachFileIcon />
                            </button>

                            <button
                                type="button"
                                onClick={() => handleDownloadDocument(getFileNameByCode(CODE_DOCS_CONVOC.INF_CDV.ID, convocatoriaConfig.docsGenerated))}
                                className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                                disabled={validateDocumentGenerated(CODE_DOCS_CONVOC.INF_CDV.ID, convocatoriaConfig.docsGenerated)}
                            >
                                <FileApproveIcon />


                            </button>

                        </div>

                }

            </CustomTableCell>
            <CustomTableCell
                width='130px'
                align='center'>
                {/* Modificación del RDP */}
                {
                    convocatoriaConfig.docsReq.indexOf(CODE_DOCS_CONVOC.MOD_RDP.ID) === -1
                        ? '-'
                        : <div className="flex items-center justify-center gap-3">
                            <button
                                type="button"
                                onClick={() => openModalUploadDocConv(formatAsambleaGestionReq(convocatoriaConfig, CODE_DOCS_CONVOC.MOD_RDP.ID,
                                    CODE_DOCS_CONVOC.MOD_RDP.TEXT))}
                                className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                                disabled={disableUploadFiles || disableAllActions}
                            >
                                <AttachFileIcon />
                            </button>

                            <button
                                type="button"
                                onClick={() => handleDownloadDocument(getFileNameByCode(CODE_DOCS_CONVOC.MOD_RDP.ID, convocatoriaConfig.docsGenerated))}
                                className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                                disabled={validateDocumentGenerated(CODE_DOCS_CONVOC.MOD_RDP.ID, convocatoriaConfig.docsGenerated)}
                            >
                                <FileApproveIcon />


                            </button>

                        </div>
                }

            </CustomTableCell>
            <CustomTableCell
                width='130px'
                align='center'>
                {/* Informe sobre Aumentos de Capital */}
                {
                    convocatoriaConfig.docsReq.indexOf(CODE_DOCS_CONVOC.INF_AUM.ID) === -1
                        ? '-'
                        : <div className="flex items-center justify-center gap-3">
                            <button
                                type="button"
                                onClick={() => openModalUploadDocConv(formatAsambleaGestionReq(convocatoriaConfig, CODE_DOCS_CONVOC.INF_AUM.ID,
                                    CODE_DOCS_CONVOC.INF_AUM.TEXT))}
                                className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                                disabled={disableUploadFiles || disableAllActions}
                            >
                                <AttachFileIcon />
                            </button>

                            <button
                                type="button"
                                onClick={() => handleDownloadDocument(getFileNameByCode(CODE_DOCS_CONVOC.INF_AUM.ID, convocatoriaConfig.docsGenerated))}
                                className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                                disabled={validateDocumentGenerated(CODE_DOCS_CONVOC.INF_AUM.ID, convocatoriaConfig.docsGenerated)}
                            >
                                <FileApproveIcon />

                            </button>

                        </div>
                }

            </CustomTableCell>
            <CustomTableCell width="100px" align="center">
                <div className="flex items-center justify-center h-full">
                    <CustomCheckbox
                        disabled={disablePublicar || disableAllActions}
                        checked={listSelectedPublicar.includes(convocatoriaConfig)}
                        onChange={() => handleSelectPublicar(convocatoriaConfig)}
                    />
                </div>
            </CustomTableCell>
            <CustomTableCell
                width='135px'
                align='center'>
                {convocatoriaConfig.fecAvisoConv}
            </CustomTableCell>
            <CustomTableCell width="100px" align="center">
                <div className="flex items-center justify-center h-full">
                    <CustomCheckbox
                        disabled={disableEnviar || disableAllActions}
                        checked={listSelectedSend.includes(convocatoriaConfig)}
                        onChange={() => handleSelectSend(convocatoriaConfig)}
                    />
                </div>
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                <LabelStatus
                    title={convocatoriaConfig.estadoDesc}
                    codeStatus={convocatoriaConfig.estado}
                    textStyles={GESTION_CONV_TEXT_STYLES}
                    bgStyles={GESTION_CONV_BG_STYLES}
                />

            </CustomTableCell>

        </>
    );
};