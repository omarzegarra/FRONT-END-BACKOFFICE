import { useGetAttendanceRealTime } from "../hooks/useGetAttendanceRealTime";
import MonitoringEventFilters from "./MonitorFilters/MonitoringEventFilters";
import { AttendanceRealTimeTable } from "./MonitorMainTable/AttendanceRealTimeTable";

export const MonitoringEvent = () => {

    return (

        <>
            <MonitoringEventFilters />
            <AttendanceRealTimeTable />
        </>
    )

}