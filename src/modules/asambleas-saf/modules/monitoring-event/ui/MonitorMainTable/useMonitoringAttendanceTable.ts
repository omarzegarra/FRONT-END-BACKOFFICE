import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetAttendanceRealTime } from "../../hooks/useGetAttendanceRealTime";
import { useUpdateAttendanceByRegistrant } from "../../hooks/useUpdateAttendanceByRegistrant";

export const useMonitoringAttendamceTable = () => {

    const {
        listAttendanceTable,
        isFetchingListAttendanceTable,
        totalElements,
        totalPages,
        urlSearchPagParams,
        setUrlSearchPagParams,
    } = useGetAttendanceRealTime();

    const { updateAttendanceRegistrant } = useUpdateAttendanceByRegistrant();

    const handleUpdateAttendanceRegistrant = (regId: string, newStatus: string) => {
        let updRequest = {
            idRegistrant: regId,
            newStatus: newStatus
        }

        updateAttendanceRegistrant(updRequest)
    }

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: listAttendanceTable,
        estimateSize: 200,
    });

    return {
        parentRef,
        virtualizer,
        isFetchingListAttendanceTable,
        listAttendanceTable,
        setUrlSearchPagParams,
        totalElements,
        totalPages,
        urlSearchPagParams,
        handleUpdateAttendanceRegistrant
    };

}