import { useState } from "react";
import { useMonitorEventContext } from "../provider/MonitorEventProvider";
import { getAttendanceInfo } from "../service/monitor-event.service";
import { useQuery } from "@tanstack/react-query";

export const useGetAttendanceRealTime = () => {
    const [totalElements, setTotalElements] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const { attendanceFiltersBody, urlSearchPagParams, setUrlSearchPagParams, setListAttendanceRealTimeTable, searchTrigger } = useMonitorEventContext();

    const { data: listAttendanceTable, isFetching: isFetchingListAttendanceTable } = useQuery({
        queryKey: ['getAttendanceRealTime', attendanceFiltersBody, urlSearchPagParams, searchTrigger],
        queryFn: async () => {
            const raw = await getAttendanceInfo(attendanceFiltersBody, urlSearchPagParams.page, urlSearchPagParams.size);
            setTotalElements(raw.data.totalElements);
            setTotalPages(raw.data.totalPages);
            setListAttendanceRealTimeTable(raw.data.content)

            return raw.data.content;
        },
        enabled: !!attendanceFiltersBody && !!urlSearchPagParams && !!searchTrigger,
        initialData: []
    });

    return {
        listAttendanceTable,
        isFetchingListAttendanceTable,
        totalElements,
        totalPages,
        urlSearchPagParams,
        setUrlSearchPagParams
    };
}