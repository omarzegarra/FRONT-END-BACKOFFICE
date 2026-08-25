import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { IAsambleaViewResp } from "../../interface/setup-asamblea.interface";
import { Tooltip } from "@mui/material";
import { BackArrow, CancelCircleIcon, CheckIcon, FileApproveIcon, FolderAddIcon, FolderCloseIcon, FolderOpenIcon, ForbiddenIcon, LinkIcon, PencilEditIcon, SavingIcon, SendSquareIcon, SquareCheckIcon, TimerIcon } from "@global/icons";
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon";
import { LabelStatus } from "modules/asambleas-saf/atoms/LabelStatus";
import { useSetupAsambleaContext } from "../../provider/SetupAsambleaProvider";
import { formatToAsambBasicInfo } from "../../adapter/setup-asambleas.adapter";
import { ASAMBLEA_STATES } from "../../const";


interface AsambleaRowProps {
    asambleaConfig: IAsambleaViewResp
}

export const AsambleaConfigRow = ({ asambleaConfig }: AsambleaRowProps) => {

    const { openModalAsambleaForm, openModalFinalAsambleaForm } = useSetupAsambleaContext();

    return (
        <>
            <CustomTableCell
                width='120px'
                align='center'>
                <div className="flex items-center justify-center gap-4">
                    <button type="button"
                        disabled={asambleaConfig.estado !== String(ASAMBLEA_STATES.EN_PROCESO.ID)}
                        className={asambleaConfig.estado !== String(ASAMBLEA_STATES.EN_PROCESO.ID) ? "cursor-not-allowed" : undefined}
                        onClick={() => openModalAsambleaForm(formatToAsambBasicInfo(asambleaConfig))}>
                        <Tooltip title="Editar Asamblea" placement="top" arrow>
                            <span>
                                <PencilEditIcon
                                    htmlColor={asambleaConfig.estado !== String(ASAMBLEA_STATES.EN_PROCESO.ID) ? "#C8C8C8" : "#1164e7"}
                                />
                            </span>
                        </Tooltip>
                    </button>

                    <button type="button"
                        disabled={asambleaConfig.estado !== String(ASAMBLEA_STATES.EN_PROCESO.ID)}
                        className={asambleaConfig.estado !== String(ASAMBLEA_STATES.EN_PROCESO.ID) ? "cursor-not-allowed" : undefined}
                        onClick={() => openModalFinalAsambleaForm(asambleaConfig)}>
                        <Tooltip title="Finalizar Asamblea" placement="top" arrow>
                            <span>
                                <LinkIcon
                                    htmlColor={asambleaConfig.estado !== String(ASAMBLEA_STATES.EN_PROCESO.ID) ? "#C8C8C8" : "#1164e7"}
                                />
                            </span>
                        </Tooltip>
                    </button>
                </div>
            </CustomTableCell>
            <CustomTableCell
                width='100px'
                align='center'>
                {asambleaConfig.codFon}
            </CustomTableCell>
            <CustomTableCell
                width='190px'
                align='center'>
                {asambleaConfig.nomFon}
            </CustomTableCell>
            <CustomTableCell
                width='200px'
                align='center'>
                <LabelStatus title={asambleaConfig.estDesc} codeStatus={asambleaConfig.estado} />
            </CustomTableCell>
            <CustomTableCell
                width='100px'
                align='center'>
                {asambleaConfig.anio}
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                {asambleaConfig.fechaAvisoC}
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                {asambleaConfig.tipQuorum}
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                {!!asambleaConfig.fechaAsamblea1
                    ? <div>
                        <span>{asambleaConfig.fechaAsamblea1.split('T')[0]}</span><br />
                        <span className="text-slate-600">{asambleaConfig.fechaAsamblea1.split('T')[1]}</span>
                    </div>
                    : <span></span>
                }
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                {asambleaConfig.nomMCdv1}
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                {!!asambleaConfig.baseOpe1
                    ? asambleaConfig.baseOpe1 + ' %'
                    : ''   
                }
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                {!!asambleaConfig.fechaAsamblea2
                    ? <div>
                        <span>{asambleaConfig.fechaAsamblea2.split('T')[0]}</span><br />
                        <span className="text-slate-600">{asambleaConfig.fechaAsamblea2.split('T')[1]}</span>
                    </div>
                    : <span></span>
                }
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                {asambleaConfig.nomMCdv2}
            </CustomTableCell>
            <CustomTableCell
                width='180px'
                align='center'>
                {!!asambleaConfig.baseOpe2
                    ? asambleaConfig.baseOpe2 + ' %'
                    : ''
                }
            </CustomTableCell>
            <CustomTableCell
                width='170px'
                align='center'>
                {asambleaConfig.fechaUltimoCierre}
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                {asambleaConfig.quorumAlCierre !== null
                    ? asambleaConfig.quorumAlCierre + ' %'
                    : ''
                }
            </CustomTableCell>
            <CustomTableCell
                width='140px'
                align='center'>
                {asambleaConfig.convFinal}
            </CustomTableCell>
        </>
    );
};