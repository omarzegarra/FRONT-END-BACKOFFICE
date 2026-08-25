import { useQuery } from "@tanstack/react-query"
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter"
import { getEconomicActivity } from "modules/customer-registration/services/customer-registration.service"

export const useEconomicActivity = () => {
    const economicActivityQuery = useQuery({
        queryKey: ["economic-activity"],
        queryFn: async () => {
            const data = await getEconomicActivity()
            const formatData = selectCatalogFormatData(data.data)
            return selectCatalogAdapter(formatData)
        }
    })

    return {
        ...economicActivityQuery,
        data: economicActivityQuery.data || []
    }
}