import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { IAsistenciaPreviewResp } from "../../interface/asistencia-prev.interface";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { useAsistenciaPreviewContext } from "../../provider/AsistenciaPreviewProvider";
import { ClipFileIcon, DocumentTextIcon, FileApproveIcon } from "@global/icons";
import AttachFileIcon from "@global/icons/AttachFileIcon";
import { LabelStatus } from "modules/asambleas-saf/atoms/LabelStatus";
import { DownloadIcon } from "@global/icons/DownloadIcon";
import { GESTION_CONV_BG_STYLES, GESTION_CONV_TEXT_STYLES } from "modules/asambleas-saf/const";
import { ROL_TYPES } from "../../const/asistencia-preview.const";
import { useAsistenciaPreviewRow } from "./useAsistenciaPreviewRow";
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon";

interface AsistentePreviewRowProps {
    asistentePreview: IAsistenciaPreviewResp
}

export const AsistenciaPreviewRow = ({ asistentePreview }: AsistentePreviewRowProps) => {

    const { handleRegisterAssistant } = useAsistenciaPreviewRow()

    const { listAsistentePrevSelected, handleSelectAsistentePreview } = useAsistenciaPreviewContext()

    //Falta una condicion
    const disableRegister = asistentePreview.registrantId !== null && asistentePreview.registrantId !== "";

    return (
        <>
        
            <CustomTableCell width="90px" align="center">
                <div className="flex items-center justify-center h-full">
                    <CustomCheckbox
                        disabled={disableRegister}
                        checked={listAsistentePrevSelected.includes(asistentePreview)}
                        onChange={() => handleSelectAsistentePreview(asistentePreview)}
                    />
                </div>
            </CustomTableCell>
            <CustomTableCell
                width='150px'
                align='center'>
                {ROL_TYPES[asistentePreview.rol]}
            </CustomTableCell>
            <CustomTableCell
                width='200px'
                align='center'>
                {asistentePreview.prevRegName}
            </CustomTableCell>
            <CustomTableCell
                width='200px'
                align='center'>
                {asistentePreview.prevRegApellido}
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                {asistentePreview.prevRegNroDoc}
            </CustomTableCell>
            
            <CustomTableCell
                width='200px'
                align='center'>
                {asistentePreview.prevRegEmail}
            </CustomTableCell>
            <CustomTableCell
                width='90px'
                align='center'>
                {asistentePreview.codSaf}
            </CustomTableCell>
            <CustomTableCell
                width='150px'
                align='center'>
                {asistentePreview.tipoCliDesc}
            </CustomTableCell>
            <CustomTableCell
                width='150px'
                align='center'>
                {asistentePreview.tipoCuenDesc}
            </CustomTableCell>
            
            <CustomTableCell
                width='90px'
                align='center'>
                {asistentePreview.nroCuotas}
            </CustomTableCell>
            <CustomTableCell
                width='130px'
                align='center'>
                {asistentePreview.participacion + " %"}
            </CustomTableCell>
            <CustomTableCell
                width='300px'
                align='center'>
                {asistentePreview.repreName}
            </CustomTableCell>
            <CustomTableCell
                width='110px'
                align='center'>
                {asistentePreview.registrantId
                    ? <CheckAproveIcon />
                    : <></>
                }

            </CustomTableCell>

        </>
    );
};