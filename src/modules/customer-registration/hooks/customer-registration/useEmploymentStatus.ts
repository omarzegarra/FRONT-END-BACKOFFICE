import { useQuery } from "@tanstack/react-query"
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter"
import { getEmploymentStatus } from "modules/customer-registration/services/customer-registration.service"

export const useEmploymentStatus = () => {
    const employmentStatusQuery = useQuery({
        queryKey: ["employment-status"],
        queryFn: async () => {
            const data = await getEmploymentStatus()
            const formatData = selectCatalogFormatData(data.data)
            return selectCatalogAdapter(formatData)
        }
    })

    return {
        ...employmentStatusQuery,
        data: employmentStatusQuery.data || []
    }
}