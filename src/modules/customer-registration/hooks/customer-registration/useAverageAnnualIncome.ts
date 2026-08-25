import { useQuery } from "@tanstack/react-query"
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter"
import { getAverageAnnualIncome } from "modules/customer-registration/services/customer-registration.service"

export const useAverageAnnualIncome = () => {
    const averageQuery = useQuery({
        queryKey: ["average-annual-income"],
        queryFn: async () => {
            const data = await getAverageAnnualIncome()
            const formatData = selectCatalogFormatData(data.data)
            return selectCatalogAdapter(formatData)
        }
    })

    return {
        ...averageQuery,
        data: averageQuery.data || []
    }
}