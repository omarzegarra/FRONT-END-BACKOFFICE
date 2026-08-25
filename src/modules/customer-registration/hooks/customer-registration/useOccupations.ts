import { useQuery } from "@tanstack/react-query"
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter"
import { getOccupations } from "modules/customer-registration/services/customer-registration.service"

export const useOccupations = () => {
    const occupationsQuery = useQuery({
        queryKey: ["occupations"],
        queryFn: async () => {
            const data = await getOccupations()
            const formatData = selectCatalogFormatData(data.data)
            return selectCatalogAdapter(formatData)
        }
    })

    return {
        ...occupationsQuery,
        data: occupationsQuery.data || []
    }
}