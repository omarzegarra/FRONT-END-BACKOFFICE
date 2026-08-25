import { useQuery } from "@tanstack/react-query"
import { getColocAgents } from "../service/setupfund.service"
import { formatAgentColocsAll } from "../adapter/setup-fund.adapter";

export const useGetColocAgents = () => {

    const {data: colocAgents, isFetching: isFetchingColocAgents} = useQuery({
        queryKey: ['getColocAgents'],
        queryFn: async () => {
            const raw = await getColocAgents();
            return formatAgentColocsAll(raw.data)
        },
        enabled: true,
        initialData: []
    });

    return {
        colocAgents,
        isFetchingColocAgents
    }
}