import { IConvocatoriaResponse } from "../../nomina-previo/interface/asistencia-prev.interface"
import { IAttendanceRTimeFiltersReq } from "../interface/monitor-event.interface"
import { MonitorEventReqSchema } from "../schema/monitor-event.schema"

export const formatAttendanceToFilterReq = (data: MonitorEventReqSchema, convData: IConvocatoriaResponse): IAttendanceRTimeFiltersReq => {
  return {
    convocationId: Number(data.convocatoriaId),
    idRegistrant: !!data.registranteId ? data.registranteId : '' ,
    meetingStatus: !!data.status ? data.status : ''
  }
}