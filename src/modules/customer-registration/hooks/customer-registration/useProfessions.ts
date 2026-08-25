import { useQuery } from "@tanstack/react-query"
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter"
import { getProfessions } from "modules/customer-registration/services/customer-registration.service"

export const useProfessions = () => {
    const professionsQuery = useQuery({
        queryKey: ["professions"],
        queryFn: async () => {
            const data = await getProfessions()
            const formatData = selectCatalogFormatData(data.data)
            return selectCatalogAdapter(formatData)
        }
    })

    return {
        ...professionsQuery,
        data: professionsQuery.data || []
    }
}