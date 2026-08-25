import { useQuery } from "@tanstack/react-query";
import { getCalendarEventData } from "../../service/main-calendar.service";
import { formatCalendarEventData } from "../../adapter/main-calendar";

export const useGetCalendarEventData = (year: number, codFon: number, nConv: number) => {
	const { data: calendarEventData, isFetching: isFetchingCalendarEventData } = useQuery({
		queryKey: ['getCalendarioEventData', { year, codFon, nConv }],
		queryFn: async () => {
			const raw = await getCalendarEventData(year, codFon, nConv);
			return formatCalendarEventData(raw.data);
		},
		initialData: {
			fundName: '',
			callDate: '',
			callHour: '',
			quorumCode: '',
			quorumType: '',
			operatingBase: '',
			cdvMember: '',
			closingDate: '',
			quorumPercentage: 0,
			status: '',
			statusDescription: '',
			fundCode: ''
		}
	});

	return {
		calendarEventData,
		isFetchingCalendarEventData
	};
}
