import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { IAttendanceRealTimeResp } from "../../interface/monitor-event.interface";
import { ROL_TYPES } from "modules/asambleas-saf/modules/nomina-previo/const/asistencia-preview.const";
import { Tooltip } from "@mui/material";
import { CheckAproveIcon } from "@global/icons/CheckAproveIcon";
import { CancelCircleIcon } from "@global/icons";
import { LabelStatus } from "modules/asambleas-saf/atoms/LabelStatus";
import { ASISTENCIA_STATUS_BG_STYLES, ASISTENCIA_STATUS_TEXT_STYLES } from "../../const/monitor-event.const";

interface AsistantZoomRowProps {
    asistantZoom: IAttendanceRealTimeResp,
    handleUpdateAttendanceRegistrant: (regId: string, newStatus: string) => void
}

export const AttendanceRTimeRow = ({ asistantZoom, handleUpdateAttendanceRegistrant }: AsistantZoomRowProps) => {

    const disabledUpdateIN = !asistantZoom.eventDate || asistantZoom.statusMeeting === 'IN';
    const disabledUpdateOUT = !asistantZoom.eventDate || asistantZoom.statusMeeting === 'OUT';

    return (
        <>
            <CustomTableCell
                width='100px'
                align='center'>
                {asistantZoom.idRegistrant}
            </CustomTableCell>
            <CustomTableCell
                width='200px'
                align='center'>
                {asistantZoom.firstname}
            </CustomTableCell>
            <CustomTableCell
                width='200px'
                align='center'>
                {asistantZoom.lastname}
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                {ROL_TYPES[asistantZoom.role]}
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                {asistantZoom.numberDocument}
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                {asistantZoom.email}
            </CustomTableCell>
            <CustomTableCell
                width='110px'
                align='center'>
                {asistantZoom.quote}
            </CustomTableCell>

            <CustomTableCell
                width='115px'
                align='center'>
                {asistantZoom.participation + " %"}
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <LabelStatus
                    title={asistantZoom.statusMeeting}
                    codeStatus={asistantZoom.statusMeeting}
                    textStyles={ASISTENCIA_STATUS_TEXT_STYLES}
                    bgStyles={ASISTENCIA_STATUS_BG_STYLES}
                    width={115}
                />
            </CustomTableCell>
            <CustomTableCell
                width='120px'
                align='center'>
                <div className="flex items-center justify-center gap-4">
                    <button type="button"
                        disabled={disabledUpdateIN}
                        className={disabledUpdateIN ? "cursor-not-allowed" : undefined}
                        onClick={() => handleUpdateAttendanceRegistrant(asistantZoom.idRegistrant, 'IN')}
                    >
                        <Tooltip title="Cambiar a estado IN" placement="top" arrow>
                            <span>
                                <CheckAproveIcon size={28}
                                    iconColor={disabledUpdateIN ? "#C8C8C8" : "#12AC59"}
                                />
                            </span>
                        </Tooltip>
                    </button>

                    <button type="button"
                        disabled={disabledUpdateOUT}
                        className={disabledUpdateOUT ? "cursor-not-allowed" : undefined}
                        onClick={() => handleUpdateAttendanceRegistrant(asistantZoom.idRegistrant, 'OUT')}
                    >
                        <Tooltip title="Cambiar a estado OUT" placement="top" arrow>
                            <span>
                                <CancelCircleIcon
                                    color={disabledUpdateOUT ? "#C8C8C8" : "#c82b2b"} size={28} />
                            </span>
                        </Tooltip>
                    </button>
                </div>
            </CustomTableCell>
            <CustomTableCell
                width='110px'
                align='center'>
                {!!asistantZoom.eventDate
                    ? <div>
                        <span>{asistantZoom.eventDate.split('T')[0]}</span><br />
                        <span className="text-slate-600">{asistantZoom.eventDate.split('T')[1].substring(0, 8)}</span>
                    </div>
                    : <span></span>
                }
            </CustomTableCell>

        </>
    );
};